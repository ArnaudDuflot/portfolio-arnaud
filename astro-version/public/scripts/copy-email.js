(function () {
  var emailAddress = 'duflot.arnaud@proton.me';
  var toastTimers = {};

  function showCopied(toast) {
    if (!toast) return;
    var id = toast.id || 'default';
    toast.classList.add('visible');
    if (toastTimers[id]) clearTimeout(toastTimers[id]);
    toastTimers[id] = setTimeout(function () {
      toast.classList.remove('visible');
    }, 2000);
  }

  function fallbackCopy(text, toast) {
    var input = document.createElement('input');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showCopied(toast);
    } catch (e) {
      console.error('Copy failed', e);
    }
    document.body.removeChild(input);
  }

  function copyEmail(toast) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailAddress).then(function () {
        showCopied(toast);
      }).catch(function () {
        fallbackCopy(emailAddress, toast);
      });
    } else {
      fallbackCopy(emailAddress, toast);
    }
  }

  // Event delegation survives Astro ViewTransitions across all routes
  if (!window.__copyEmailDelegated) {
    window.__copyEmailDelegated = true;
    document.addEventListener('click', function (e) {
      var btn = e.target && e.target.closest ? e.target.closest('#copyEmailBtn, #copyEmailBtnProject') : null;
      if (!btn) return;
      var toastId = btn.id === 'copyEmailBtnProject' ? 'copyToastProject' : 'copyToast';
      copyEmail(document.getElementById(toastId));
    });
  }
})();
