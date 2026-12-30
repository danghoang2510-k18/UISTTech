/* ==========================================================================
   Activities & News Page: Tab Switching & Job Application Modal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  var tabNews = document.getElementById('tab-news');
  var tabJobs = document.getElementById('tab-jobs');
  var panelNews = document.getElementById('panel-news');
  var panelJobs = document.getElementById('panel-jobs');

  var jobModal = document.getElementById('job-modal');
  var jobModalTitle = document.getElementById('job-modal-title');
  var jobModalClose = document.getElementById('job-modal-close');
  var jobForm = document.getElementById('job-form');

  function showTab(isJobs) {
    if (!tabNews || !tabJobs || !panelNews || !panelJobs) return;

    panelNews.hidden = isJobs;
    panelJobs.hidden = !isJobs;

    tabNews.classList.toggle('is-active', !isJobs);
    tabJobs.classList.toggle('is-active', isJobs);
    tabNews.setAttribute('aria-selected', String(!isJobs));
    tabJobs.setAttribute('aria-selected', String(isJobs));
  }

  if (tabNews && tabJobs) {
    tabNews.addEventListener('click', function () { showTab(false); });
    tabJobs.addEventListener('click', function () { showTab(true); });
    if (window.location.hash === '#tuyen-dung') showTab(true);
  }

  if (!jobModal || !jobForm) return;

  function closeModal() {
    jobModal.hidden = true;
  }

  document.querySelectorAll('.apply-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (jobModalTitle) {
        jobModalTitle.textContent = 'Ứng tuyển: ' + (btn.dataset.job || '');
      }
      jobModal.hidden = false;
    });
  });

  if (jobModalClose) jobModalClose.addEventListener('click', closeModal);
  jobModal.addEventListener('click', function (e) {
    if (e.target === jobModal) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !jobModal.hidden) closeModal();
  });

  jobForm.addEventListener('submit', function (e) {
    e.preventDefault();
    closeModal();
    jobForm.reset();
    if (window.STTechUI) {
      window.STTechUI.showToast('Đã ghi nhận hồ sơ mô phỏng (không gửi dữ liệu).', 'success');
    }
  });
});
