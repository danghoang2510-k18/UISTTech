# Downloads every hotlinked image into assets/ and points the source files to the local copies.
# Safe to run again: links that failed are left unchanged.
$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root = $PSScriptRoot
$assets = Join-Path $root 'assets'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$base = 'https://lh3.googleusercontent.com/aida/'

# Last 14 characters of each link -> file name
$names = @{
  'RA3u1n-OjRXsp7' = 'logo-sttech'
  '2ZIC_P8ysB3nzw' = 'hero-bg'
  'hVTNPpwWw67GTA' = 'san-pham-ams'
  'ZR0GA5PxtbhaqA' = 'san-pham-dms'
  '0Tn0VOg9qa-Frx' = 'san-pham-tmis'
  'h6stUkYY2pz_OO' = 'san-pham-cbvc'
  'iK32EamMkVCxB0' = 'san-pham-edis'
  'fhMIswSAHQEBpg' = 'san-pham-lms'
  'M8EGNVduHXSu1w' = 'san-pham-ebook'
  'HBFinlZLdCjugG' = 'san-pham-rms'
  'Z3twGaFZ4ZJVUw' = 'tin-thong-tu'
  'FjY2l8ZnxcUfF0' = 'tin-lich-nghi-le'
  '7QRKdqygCrPDVH' = 'tin-tap-huan'
}

$files = @(Get-ChildItem -Path $root -Filter '*.html' -File) + @(Get-ChildItem -Path (Join-Path $root 'js') -Filter '*.js' -File)
$pattern = [regex]::Escape($base) + '[A-Za-z0-9_\-]+'
$urls = @($files | ForEach-Object { [regex]::Matches([IO.File]::ReadAllText($_.FullName, $utf8), $pattern) } | ForEach-Object { $_.Value } | Sort-Object -Unique)

if ($urls.Count -eq 0) { Write-Host 'No online images left. Nothing to do.'; exit 0 }
[void][IO.Directory]::CreateDirectory($assets)

$done = @{}
$failed = 0
foreach ($url in $urls) {
  $key = $url.Substring($url.Length - 14)
  $name = $names[$key]
  if (-not $name) { $name = 'image-' + $key }
  $saved = $false
  # Ask for a 1600px version first, then fall back to the original link
  foreach ($try in @(($url + '=w1600'), $url)) {
    try {
      $res = Invoke-WebRequest -Uri $try -UseBasicParsing -TimeoutSec 60
      $type = ([string]@($res.Headers['Content-Type'])[0]).Split(';')[0].Trim()
      $ext = switch ($type) { 'image/png' {'.png'} 'image/jpeg' {'.jpg'} 'image/webp' {'.webp'} 'image/gif' {'.gif'} default {''} }
      if (-not $ext) { throw "not an image: $type" }
      [IO.File]::WriteAllBytes((Join-Path $assets ($name + $ext)), $res.RawContentStream.ToArray())
      $done[$url] = './assets/' + $name + $ext
      Write-Host "OK    $name$ext"
      $saved = $true
      break
    } catch { $reason = $_.Exception.Message }
  }
  if (-not $saved) { $failed++; Write-Host "FAIL  $name - $reason" }
}

foreach ($f in $files) {
  $old = [IO.File]::ReadAllText($f.FullName, $utf8)
  $new = $old
  foreach ($url in $done.Keys) { $new = $new.Replace($url, $done[$url]) }
  if ($new -cne $old) { [IO.File]::WriteAllText($f.FullName, $new, $utf8) }
}
Write-Host ''
Write-Host "Downloaded $($done.Count) of $($urls.Count) images. Failed: $failed"
if ($failed -gt 0) { exit 1 }
