const adminApiBase = '/api';
let adminToken = localStorage.getItem('vt_admin_token') || '';

async function adminFetch(url, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };
  if (adminToken) {
    headers.Authorization = `Bearer ${adminToken}`;
  }

  const res = await fetch(url, { ...options, headers });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Request failed');
  }
  return res.headers.get('content-type')?.includes('application/json') ? res.json() : res.text();
}

function showSection(id) {
  ['admin-courses', 'admin-students', 'admin-demos', 'admin-invoices'].forEach((sec) => {
    const el = document.getElementById(sec);
    if (el) {
      el.style.display = sec === id ? 'block' : 'none';
    }
  });
}

async function loginAdmin() {
  const form = document.getElementById('admin-login-form');
  const msg = document.getElementById('admin-login-message');
  const panel = document.getElementById('admin-panel');
  const loginSection = document.getElementById('admin-login-section');

  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'form-message';
    const password = document.getElementById('admin-password').value;
    try {
      const data = await adminFetch(`${adminApiBase}/admin_login.php`, {
        method: 'POST',
        body: JSON.stringify({ password })
      });
      adminToken = data.token;
      localStorage.setItem('vt_admin_token', adminToken);
      msg.textContent = 'Login successful.';
      msg.classList.add('success');
      loginSection.style.display = 'none';
      panel.style.display = 'block';
      await Promise.all([loadAdminCourses(), loadAdminStudents(), loadAdminDemos(), loadAdminInvoices()]);
      showSection('admin-courses');
    } catch (err) {
      console.error(err);
      msg.textContent = 'Invalid password.';
      msg.classList.add('error');
    }
  });

  // Auto-show panel if token exists; will fail on first call if invalid
  if (adminToken) {
    try {
      panel.style.display = 'block';
      loginSection.style.display = 'none';
      await Promise.all([loadAdminCourses(), loadAdminStudents(), loadAdminDemos(), loadAdminInvoices()]);
      showSection('admin-courses');
    } catch (err) {
      // token invalid; clear and show login
      console.warn('Admin token invalid, clearing.');
      localStorage.removeItem('vt_admin_token');
      adminToken = '';
      panel.style.display = 'none';
      loginSection.style.display = 'block';
    }
  }
}

function setupAdminTabs() {
  document.querySelectorAll('[data-admin-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-admin-tab');
      showSection(`admin-${id}`);
    });
  });
}

async function loadAdminCourses() {
  const table = document.getElementById('courses-table');
  if (!table) return;
  const courses = await adminFetch(`${adminApiBase}/courses.php`);
  const rows = [
    '<tr><th>ID</th><th>Name</th><th>Category</th><th>Duration</th><th>Price</th><th></th></tr>',
    ...courses.map(
      (c) =>
        `<tr><td>${c.id}</td><td>${c.name}</td><td>${c.category || ''}</td><td>${c.duration ||
          ''}</td><td>${c.price || ''}</td><td><button data-del-course="${c.id}" class="btn btn-small btn-outline">Delete</button></td></tr>`
    )
  ];
  table.innerHTML = rows.join('');

  table.querySelectorAll('[data-del-course]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-del-course');
      if (!confirm('Delete this course?')) return;
      await adminFetch(`${adminApiBase}/courses.php`, {
        method: 'POST',
        body: JSON.stringify({ action: 'delete', id })
      });
      await loadAdminCourses();
    });
  });
}

async function setupCourseForm() {
  const form = document.getElementById('course-form');
  const msg = document.getElementById('course-message');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'form-message';
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    try {
      await adminFetch(`${adminApiBase}/courses.php`, {
        method: 'POST',
        body: JSON.stringify({ ...data, action: 'create' })
      });
      msg.textContent = 'Course added.';
      msg.classList.add('success');
      form.reset();
      await loadAdminCourses();
    } catch (err) {
      console.error(err);
      msg.textContent = 'Failed to add course.';
      msg.classList.add('error');
    }
  });
}

async function loadAdminStudents() {
  const table = document.getElementById('students-table');
  if (!table) return;
  const students = await adminFetch(`${adminApiBase}/students.php`);
  const rows = [
    '<tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Source</th><th>Status</th></tr>',
    ...students.map(
      (s) =>
        `<tr><td>${s.id}</td><td>${s.name}</td><td>${s.email}</td><td>${s.phone ||
          ''}</td><td>${s.source || ''}</td><td>${s.status || ''}</td></tr>`
    )
  ];
  table.innerHTML = rows.join('');
}

async function loadAdminDemos() {
  const table = document.getElementById('demos-table');
  if (!table) return;
  const demos = await adminFetch(`${adminApiBase}/demo_bookings.php`);
  const rows = [
    '<tr><th>ID</th><th>Name</th><th>Email</th><th>Course</th><th>Date/Time</th><th>Status</th></tr>',
    ...demos.map(
      (d) =>
        `<tr><td>${d.id}</td><td>${d.name || ''}</td><td>${d.email || ''}</td><td>${d.course_id ||
          ''}</td><td>${d.preferred_datetime || ''}</td><td>${d.status || ''}</td></tr>`
    )
  ];
  table.innerHTML = rows.join('');
}

async function loadAdminInvoices() {
  const table = document.getElementById('invoices-table');
  if (!table) return;
  const invoices = await adminFetch(`${adminApiBase}/invoices.php`);
  const rows = [
    '<tr><th>ID</th><th>Client</th><th>Email</th><th>Amount</th><th>Status</th><th></th></tr>',
    ...invoices.map(
      (inv) =>
        `<tr><td>${inv.id}</td><td>${inv.client_name}</td><td>${inv.client_email ||
          ''}</td><td>${inv.currency || 'INR'} ${inv.amount}</td><td>${inv.status ||
          ''}</td><td><button data-download-inv="${inv.id}" class="btn btn-small btn-primary">Download</button></td></tr>`
    )
  ];
  table.innerHTML = rows.join('');

  table.querySelectorAll('[data-download-inv]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const id = btn.getAttribute('data-download-inv');
      const url = `${adminApiBase}/invoice_download.php?id=${id}`;
      window.open(url, '_blank');
    });
  });
}

async function setupInvoiceForm() {
  const form = document.getElementById('invoice-form');
  const msg = document.getElementById('invoice-message');
  if (!form) return;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'form-message';
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    try {
      await adminFetch(`${adminApiBase}/invoices.php`, {
        method: 'POST',
        body: JSON.stringify({ ...data, action: 'create' })
      });
      msg.textContent = 'Invoice created.';
      msg.classList.add('success');
      form.reset();
      await loadAdminInvoices();
    } catch (err) {
      console.error(err);
      msg.textContent = 'Failed to create invoice.';
      msg.classList.add('error');
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  setupAdminTabs();
  loginAdmin();
  setupCourseForm();
  setupInvoiceForm();
});


