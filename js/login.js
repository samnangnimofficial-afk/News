/* ============================================================
   DailyPulse – login.js
   ============================================================ */

/* ── DATETIME ── */
const datetimeEl = document.getElementById('datetime');
if (datetimeEl) {
  datetimeEl.textContent = new Date().toLocaleDateString('en-GB', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

/* ── ELEMENTS ── */
const tabSignIn    = document.getElementById('tabSignIn');
const tabSignUp    = document.getElementById('tabSignUp');
const formSignIn   = document.getElementById('formSignIn');
const formSignUp   = document.getElementById('formSignUp');
const formForgot   = document.getElementById('formForgot');
const formSuccess  = document.getElementById('formSuccess');
const headerSwitchBtn = document.getElementById('headerSwitchBtn');
const headerHint      = document.getElementById('headerHint');

/* ── TAB SWITCHING ── */
function showTab(tab) {
  // Hide all forms
  [formSignIn, formSignUp, formForgot, formSuccess].forEach(f => f.classList.add('hidden'));

  if (tab === 'signin') {
    tabSignIn.classList.add('active');
    tabSignUp.classList.remove('active');
    formSignIn.classList.remove('hidden');
    headerSwitchBtn.textContent = 'Sign Up';
    headerHint.textContent = "Don't have an account?";
  } else {
    tabSignUp.classList.add('active');
    tabSignIn.classList.remove('active');
    formSignUp.classList.remove('hidden');
    headerSwitchBtn.textContent = 'Sign In';
    headerHint.textContent = 'Already have an account?';
  }

  // Clear all errors on tab switch
  clearAllErrors();
}

tabSignIn.addEventListener('click', () => showTab('signin'));
tabSignUp.addEventListener('click', () => showTab('signup'));

// Header switch button
headerSwitchBtn.addEventListener('click', () => {
  const current = tabSignIn.classList.contains('active') ? 'signin' : 'signup';
  showTab(current === 'signin' ? 'signup' : 'signin');
});

// In-form switch links
document.querySelectorAll('.switch-link').forEach(btn => {
  btn.addEventListener('click', () => showTab(btn.dataset.switch));
});

/* ── FORGOT PASSWORD ── */
const forgotLink  = document.getElementById('forgotLink');
const backToSignIn = document.getElementById('backToSignIn');

if (forgotLink) {
  forgotLink.addEventListener('click', e => {
    e.preventDefault();
    formSignIn.classList.add('hidden');
    formForgot.classList.remove('hidden');
  });
}
if (backToSignIn) {
  backToSignIn.addEventListener('click', () => {
    formForgot.classList.add('hidden');
    formSignIn.classList.remove('hidden');
  });
}

/* ── TOGGLE PASSWORD VISIBILITY ── */
document.querySelectorAll('.toggle-password').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = document.getElementById(btn.dataset.target);
    if (!input) return;
    const isHidden = input.type === 'password';
    input.type = isHidden ? 'text' : 'password';
    // Swap icon style
    btn.style.opacity = isHidden ? '1' : '.5';
  });
});

/* ── PASSWORD STRENGTH ── */
const suPassword     = document.getElementById('suPassword');
const strengthWidget = document.getElementById('passwordStrength');
const bars           = [document.getElementById('bar1'), document.getElementById('bar2'), document.getElementById('bar3'), document.getElementById('bar4')];
const strengthLabel  = document.getElementById('strengthLabel');

function checkStrength(pw) {
  let score = 0;
  if (pw.length >= 8)              score++;
  if (/[A-Z]/.test(pw))            score++;
  if (/[0-9]/.test(pw))            score++;
  if (/[^A-Za-z0-9]/.test(pw))     score++;
  return score;
}

if (suPassword) {
  suPassword.addEventListener('input', () => {
    const pw = suPassword.value;
    if (!pw) {
      strengthWidget.classList.remove('visible');
      return;
    }
    strengthWidget.classList.add('visible');
    const score = checkStrength(pw);

    const levels  = ['', 'weak', 'fair', 'good', 'strong'];
    const labels  = ['', 'Weak', 'Fair', 'Good', 'Strong'];
    const colors  = ['', '#e53e3e', '#E8A020', '#3182ce', '#2a7a2a'];

    bars.forEach((bar, i) => {
      bar.className = 'strength-bar';
      if (i < score) bar.classList.add(levels[score]);
    });

    strengthLabel.textContent = pw.length < 4 ? 'Too short' : (labels[score] || 'Enter a password');
    strengthLabel.style.color = colors[score] || '#9A9693';
  });
}

/* ── VALIDATION HELPERS ── */
function setError(groupId, errorId, msg) {
  const group = document.getElementById(groupId);
  const error = document.getElementById(errorId);
  const input = group?.querySelector('input');
  if (error) error.textContent = msg;
  if (input) { input.classList.add('error'); input.classList.remove('valid'); }
  return false;
}

function setValid(groupId, errorId) {
  const group = document.getElementById(groupId);
  const error = document.getElementById(errorId);
  const input = group?.querySelector('input');
  if (error) error.textContent = '';
  if (input) { input.classList.remove('error'); input.classList.add('valid'); }
  return true;
}

function clearError(groupId, errorId) {
  const group = document.getElementById(groupId);
  const error = document.getElementById(errorId);
  const input = group?.querySelector('input');
  if (error) error.textContent = '';
  if (input) { input.classList.remove('error', 'valid'); }
}

function clearAllErrors() {
  document.querySelectorAll('.field-error').forEach(el => el.textContent = '');
  document.querySelectorAll('input').forEach(el => el.classList.remove('error', 'valid'));
}

/* ── LIVE VALIDATION ── */
// Sign In
document.getElementById('siEmail')?.addEventListener('blur', () => {
  const val = document.getElementById('siEmail').value.trim();
  if (!val) setError('siEmailGroup','siEmailError','Email is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) setError('siEmailGroup','siEmailError','Please enter a valid email');
  else setValid('siEmailGroup','siEmailError');
});
document.getElementById('siPassword')?.addEventListener('blur', () => {
  const val = document.getElementById('siPassword').value;
  if (!val) setError('siPasswordGroup','siPasswordError','Password is required');
  else setValid('siPasswordGroup','siPasswordError');
});

// Sign Up live
document.getElementById('suFirst')?.addEventListener('blur', () => {
  const val = document.getElementById('suFirst').value.trim();
  if (!val) setError('suFirstGroup','suFirstError','First name is required');
  else setValid('suFirstGroup','suFirstError');
});
document.getElementById('suLast')?.addEventListener('blur', () => {
  const val = document.getElementById('suLast').value.trim();
  if (!val) setError('suLastGroup','suLastError','Last name is required');
  else setValid('suLastGroup','suLastError');
});
document.getElementById('suEmail')?.addEventListener('blur', () => {
  const val = document.getElementById('suEmail').value.trim();
  if (!val) setError('suEmailGroup','suEmailError','Email is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) setError('suEmailGroup','suEmailError','Please enter a valid email');
  else setValid('suEmailGroup','suEmailError');
});
document.getElementById('suPassword')?.addEventListener('blur', () => {
  const val = document.getElementById('suPassword').value;
  if (!val) setError('suPasswordGroup','suPasswordError','Password is required');
  else if (val.length < 8) setError('suPasswordGroup','suPasswordError','Password must be at least 8 characters');
  else setValid('suPasswordGroup','suPasswordError');
});
document.getElementById('suConfirm')?.addEventListener('blur', () => {
  const pw  = document.getElementById('suPassword').value;
  const val = document.getElementById('suConfirm').value;
  if (!val) setError('suConfirmGroup','suConfirmError','Please confirm your password');
  else if (val !== pw) setError('suConfirmGroup','suConfirmError','Passwords do not match');
  else setValid('suConfirmGroup','suConfirmError');
});

/* ── SUBMIT HELPER ── */
function simulateSubmit(btnId, spinnerId, delay, onSuccess) {
  const btn     = document.getElementById(btnId);
  const spinner = document.getElementById(spinnerId);
  if (!btn) return;

  btn.disabled = true;
  spinner.classList.add('active');

  setTimeout(() => {
    btn.disabled = false;
    spinner.classList.remove('active');
    onSuccess();
  }, delay);
}

function showSuccess(title, subtitle) {
  [formSignIn, formSignUp, formForgot].forEach(f => f.classList.add('hidden'));
  formSuccess.classList.remove('hidden');
  document.getElementById('successTitle').textContent    = title;
  document.getElementById('successSubtitle').textContent = subtitle;

  // Animate progress bar then redirect
  setTimeout(() => {
    const bar = document.getElementById('successBar');
    bar.style.width = '100%';
  }, 50);
  setTimeout(() => {
    window.location.href = '../index.html';
  }, 2600);
}

/* ── SIGN IN SUBMIT ── */
document.getElementById('signInBtn')?.addEventListener('click', () => {
  const email = document.getElementById('siEmail').value.trim();
  const pass  = document.getElementById('siPassword').value;
  let valid   = true;

  if (!email) { setError('siEmailGroup','siEmailError','Email is required'); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('siEmailGroup','siEmailError','Please enter a valid email'); valid = false; }
  else setValid('siEmailGroup','siEmailError');

  if (!pass) { setError('siPasswordGroup','siPasswordError','Password is required'); valid = false; }
  else setValid('siPasswordGroup','siPasswordError');

  if (!valid) return;

  simulateSubmit('signInBtn', 'siSpinner', 1400, () => {
    showSuccess("You're signed in!", "Welcome back to DailyPulse. Redirecting you now…");
  });
});

/* ── SIGN UP SUBMIT ── */
document.getElementById('signUpBtn')?.addEventListener('click', () => {
  const first   = document.getElementById('suFirst').value.trim();
  const last    = document.getElementById('suLast').value.trim();
  const email   = document.getElementById('suEmail').value.trim();
  const pass    = document.getElementById('suPassword').value;
  const confirm = document.getElementById('suConfirm').value;
  const agreed  = document.getElementById('agreeTerms').checked;
  let valid     = true;

  if (!first) { setError('suFirstGroup','suFirstError','First name is required'); valid = false; }
  else setValid('suFirstGroup','suFirstError');

  if (!last) { setError('suLastGroup','suLastError','Last name is required'); valid = false; }
  else setValid('suLastGroup','suLastError');

  if (!email) { setError('suEmailGroup','suEmailError','Email is required'); valid = false; }
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('suEmailGroup','suEmailError','Please enter a valid email'); valid = false; }
  else setValid('suEmailGroup','suEmailError');

  if (!pass) { setError('suPasswordGroup','suPasswordError','Password is required'); valid = false; }
  else if (pass.length < 8) { setError('suPasswordGroup','suPasswordError','Password must be at least 8 characters'); valid = false; }
  else setValid('suPasswordGroup','suPasswordError');

  if (!confirm) { setError('suConfirmGroup','suConfirmError','Please confirm your password'); valid = false; }
  else if (confirm !== pass) { setError('suConfirmGroup','suConfirmError','Passwords do not match'); valid = false; }
  else setValid('suConfirmGroup','suConfirmError');

  const agreeErr = document.getElementById('agreeError');
  if (!agreed) { agreeErr.textContent = 'You must agree to the terms to continue'; valid = false; }
  else agreeErr.textContent = '';

  if (!valid) return;

  simulateSubmit('signUpBtn', 'suSpinner', 1600, () => {
    showSuccess('Account created!', `Welcome to DailyPulse, ${first}! Redirecting you now…`);
  });
});

/* ── FORGOT PASSWORD SUBMIT ── */
document.getElementById('resetBtn')?.addEventListener('click', () => {
  const email = document.getElementById('fpEmail').value.trim();
  const err   = document.getElementById('fpEmailError');

  if (!email) { err.textContent = 'Email is required'; return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please enter a valid email'; return; }
  err.textContent = '';

  simulateSubmit('resetBtn', 'fpSpinner', 1200, () => {
    formForgot.classList.add('hidden');
    formSuccess.classList.remove('hidden');
    document.getElementById('successTitle').textContent    = 'Check your inbox!';
    document.getElementById('successSubtitle').textContent = `We sent a password reset link to ${email}`;
    // No auto-redirect for forgot password
    document.querySelector('.success-progress').style.display = 'none';
  });
});

/* ── SOCIAL LOGIN (demo) ── */
document.querySelectorAll('.social-btn-auth').forEach(btn => {
  btn.addEventListener('click', () => {
    const provider = btn.classList.contains('google') ? 'Google' : 'Apple';
    btn.style.opacity = '.6';
    btn.textContent = `Connecting to ${provider}…`;
    setTimeout(() => {
      showSuccess(`Signed in with ${provider}!`, 'Redirecting you to DailyPulse now…');
    }, 1200);
  });
});

/* ── ENTER KEY SUBMIT ── */
document.getElementById('siPassword')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('signInBtn').click();
});
document.getElementById('suConfirm')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('signUpBtn').click();
});
document.getElementById('fpEmail')?.addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('resetBtn').click();
});

/* ── CHECK URL PARAM — auto-open signup ── */
const params = new URLSearchParams(window.location.search);
if (params.get('tab') === 'signup') showTab('signup');