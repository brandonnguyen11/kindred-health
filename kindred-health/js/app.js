/* ═══════════════════════════════════════════════
   Kindred Health — app.js
   Sections:
     1. State
     2. Auth (Login / Logout)
     3. Navigation
     4. Modal
     5. Toast
     6. Init
═══════════════════════════════════════════════ */

/* ─── 1. State ─── */
let selectedRole = 'Patient';

/* ─── 2. Auth ─── */

/**
 * Switches the active role tab (Patient / Provider) on the login form.
 * @param {HTMLElement} el  - The clicked tab button
 * @param {string}      role - 'Patient' or 'Provider'
 */
function selectRole(el, role) {
  document.querySelectorAll('.role-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  selectedRole = role;
}

/**
 * Validates the login form, then transitions to the dashboard.
 * Derives a display name and initials from the email address.
 */
function doLogin() {
  const email = document.getElementById('login-email').value.trim();
  const pass  = document.getElementById('login-pass').value;

  if (!email || !pass) {
    showToast('Please fill in all fields.');
    return;
  }

  // Derive a friendly display name from the email prefix
  const name     = email.split('@')[0]
                        .replace(/[._]/g, ' ')
                        .replace(/\b\w/g, c => c.toUpperCase());
  const initials = name.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

  // Populate dashboard user info
  document.getElementById('dash-name').textContent    = name;
  document.getElementById('dash-role').textContent    = selectedRole;
  document.getElementById('dash-avatar').textContent  = initials;
  document.getElementById('greeting-name').textContent = name.split(' ')[0];

  // Set current date greeting
  const now = new Date();
  document.getElementById('greeting-date').textContent = now.toLocaleDateString('en-US', {
    weekday: 'long',
    year:    'numeric',
    month:   'long',
    day:     'numeric'
  });

  // Switch views
  document.getElementById('login-page').style.display     = 'none';
  document.getElementById('dashboard-page').style.display = 'block';
}

/**
 * Opens the sign-out confirmation modal.
 * Overrides the modal's primary button to perform the actual sign-out.
 */
function showLogout() {
  showModal('Sign Out', 'Are you sure you want to sign out of Kindred Health?');

  const confirmBtn = document.querySelector('.modal-actions .btn-primary');
  confirmBtn.textContent = 'Sign Out';
  confirmBtn.onclick = function () {
    closeModal();
    document.getElementById('dashboard-page').style.display = 'none';
    document.getElementById('login-page').style.display     = 'flex';
    // Reset the button for future modal use
    confirmBtn.textContent = 'Submit Request';
    confirmBtn.onclick     = submitModal;
  };
}

/* ─── 3. Navigation ─── */

/**
 * Marks the clicked nav item as active and shows a toast.
 * @param {HTMLElement} el - The clicked nav anchor
 */
function navClick(el) {
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  el.classList.add('active');
  showToast('Navigating to ' + el.querySelector('span').textContent.trim());
  return false; // prevent default anchor jump
}

/* ─── 4. Modal ─── */

/**
 * Opens the shared modal with a custom title and description.
 * @param {string} title - Modal heading
 * @param {string} desc  - Modal body text
 */
function showModal(title, desc) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-desc').textContent  = desc;
  document.getElementById('modal-overlay').classList.add('show');
}

/** Closes the modal overlay. */
function closeModal() {
  document.getElementById('modal-overlay').classList.remove('show');
}

/** Closes the modal and shows a success toast. */
function submitModal() {
  closeModal();
  showToast('Request submitted successfully!');
}

/* ─── 5. Toast ─── */

let toastTimer = null;

/**
 * Displays a brief toast notification at the bottom-right of the screen.
 * Auto-dismisses after ~2.8 seconds. Clears any existing timer first.
 * @param {string} msg - Message to display in the toast
 */
function showToast(msg) {
  const toast = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;

  if (toastTimer) clearTimeout(toastTimer);
  toast.classList.add('show');
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

/* ─── 6. Init ─── */

/**
 * Allow pressing Enter on the login page to submit the form.
 */
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    const loginPage = document.getElementById('login-page');
    if (loginPage.style.display !== 'none') {
      doLogin();
    }
  }
});
