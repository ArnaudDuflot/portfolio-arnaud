(function () {
  var emailAddress = 'duflot.arnaud@proton.me';
  var toastTimers = {};
  var btnTimers = {};

  function showCopied(toast, btn) {
    if (toast) {
      var id = toast.id || 'default';
      toast.classList.add('visible');
      if (toastTimers[id]) clearTimeout(toastTimers[id]);
      toastTimers[id] = setTimeout(function () {
        toast.classList.remove('visible');
      }, 2000);
    }

    if (btn && btn.hasAttribute('data-copy-email')) {
      var label = btn.querySelector('.nav__email-label') || btn;
      var bid = btn.id || 'nav';
      if (!btn.dataset.origLabel) {
        btn.dataset.origLabel = label.textContent || 'Copy email';
      }
      label.textContent = '✓ Copied';
      btn.classList.add('is-copied');
      if (btnTimers[bid]) clearTimeout(btnTimers[bid]);
      btnTimers[bid] = setTimeout(function () {
        label.textContent = btn.dataset.origLabel || 'Copy email';
        btn.classList.remove('is-copied');
      }, 2000);
    }
  }

  function fallbackCopy(text, toast, btn) {
    var input = document.createElement('input');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.top = '0';
    input.style.left = '0';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.focus();
    input.select();
    input.setSelectionRange(0, 99999);
    try {
      document.execCommand('copy');
      showCopied(toast, btn);
    } catch (e) {
      console.error('Copy failed', e);
    }
    document.body.removeChild(input);
  }

  function copyEmail(toast, btn) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailAddress).then(function () {
        showCopied(toast, btn);
      }).catch(function () {
        fallbackCopy(emailAddress, toast, btn);
      });
    } else {
      fallbackCopy(emailAddress, toast, btn);
    }
  }

  // Event delegation survives Astro ViewTransitions across all routes
  if (!window.__copyEmailDelegated) {
    window.__copyEmailDelegated = true;
    document.addEventListener('click', function (e) {
      var btn =
        e.target && e.target.closest
          ? e.target.closest('#copyEmailBtn, #copyEmailBtnProject, [data-copy-email]')
          : null;
      if (!btn) return;
      var toast = null;
      if (btn.id === 'copyEmailBtn') toast = document.getElementById('copyToast');
      else if (btn.id === 'copyEmailBtnProject') toast = document.getElementById('copyToastProject');
      copyEmail(toast, btn);
    });
  }
})();
