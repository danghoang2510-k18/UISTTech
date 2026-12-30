/* ==========================================================================
   Contact Page: Query Param Pre-fill, Form Validation, Modal & Copy Address
   ========================================================================== */

// Số điện thoại Việt Nam: bắt đầu bằng 0 hoặc +84, theo sau là
//  - di động: đầu 3, 5, 7, 8, 9 và 8 chữ số (vd: 0912 345 678, +84 912 345 678)
//  - máy bàn: đầu 2 và 9 chữ số (vd: 028 7300 6868)
// Cho phép dấu cách, dấu chấm, gạch ngang và ngoặc đơn khi nhập.
function isVietnamesePhone(value) {
  var phone = value.replace(/[\s.\-()]/g, '');
  return /^(0|\+84)([35789]\d{8}|2\d{9})$/.test(phone);
}

document.addEventListener('DOMContentLoaded', function () {
  // 1. Pre-fill product from URL query (?product=AMS)
  var params = new URLSearchParams(window.location.search);
  var product = params.get('product');
  if (product) {
    var banner = document.getElementById('selected-product-banner');
    var select = document.getElementById('f-product');
    if (banner) {
      banner.textContent = 'Đang đăng ký tư vấn cho sản phẩm: ' + product;
      banner.hidden = false;
    }
    if (select) {
      var hasOption = Array.from(select.options).some(function (opt) {
        return opt.value === product || opt.text === product;
      });
      if (hasOption) select.value = product;
    }
  }

  // 2. Consultation Form Validation & Simulation Modal
  var form = document.getElementById('consult-form');
  var resultModal = document.getElementById('result-modal');
  var resultText = document.getElementById('result-text');
  var resultClose = document.getElementById('result-close');

  if (resultClose && resultModal) {
    resultClose.addEventListener('click', function () { resultModal.hidden = true; });
    resultModal.addEventListener('click', function (e) {
      if (e.target === resultModal) resultModal.hidden = true;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !resultModal.hidden) resultModal.hidden = true;
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('f-name').value.trim();
      var phone = document.getElementById('f-phone').value.trim();
      var org = document.getElementById('f-org').value.trim();

      var errName = document.getElementById('err-name');
      var errPhone = document.getElementById('err-phone');
      var errOrg = document.getElementById('err-org');

      var validName = name.length >= 2;
      var validPhone = isVietnamesePhone(phone);
      var validOrg = org.length >= 2;

      errName.hidden = validName;
      errPhone.hidden = validPhone;
      errOrg.hidden = validOrg;

      if (!validName || !validPhone || !validOrg) return;

      if (resultText && resultModal) {
        resultText.textContent =
          'Cảm ơn ' + name + ' đã thử gửi yêu cầu tư vấn. Đây là bản mô phỏng: thông tin chưa được gửi hoặc lưu lại.';
        resultModal.hidden = false;
      }
      form.reset();
    });
  }

  // 3. Copy Office Address
  var copyBtn = document.getElementById('copy-address-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var address = (window.STTechData && window.STTechData.officeAddress) || '';
      var done = function () {
        if (window.STTechUI) {
          window.STTechUI.showToast('Đã sao chép địa chỉ văn phòng STTech!', 'success');
        }
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(address).then(done).catch(done);
      } else {
        done();
      }
    });
  }
});
