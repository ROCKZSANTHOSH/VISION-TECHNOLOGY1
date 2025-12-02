const apiBase = '/api';

async function fetchJSON(url, options = {}) {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Request failed');
  }
  return res.headers.get('content-type')?.includes('application/json')
    ? res.json()
    : res.text();
}

async function loadCourses() {
  try {
    const courses = await fetchJSON(`${apiBase}/courses.php`);
    const listEl = document.getElementById('courses-list');
    const selectEl = document.getElementById('demo-course');

    if (listEl) {
      listEl.innerHTML = '';
      courses.forEach((c) => {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `
          <div class="course-chip">${c.category || 'Course'}</div>
          <h3>${c.name}</h3>
          <p>${c.description || ''}</p>
          <div class="course-meta">
            <span>${c.duration || ''}</span>
            <span>${c.price ? '₹ ' + c.price : ''}</span>
          </div>
          <div class="course-actions">
            <a href="#demo" class="btn btn-small btn-primary">Book Demo</a>
          </div>
        `;
        listEl.appendChild(card);
      });
    }

    if (selectEl) {
      selectEl.innerHTML = '<option value="">Select a course</option>';
      courses.forEach((c) => {
        const opt = document.createElement('option');
        opt.value = c.id;
        opt.textContent = c.name;
        selectEl.appendChild(opt);
      });
    }
  } catch (err) {
    console.error('Failed to load courses', err);
  }
}

function setupDemoForm() {
  const form = document.getElementById('demo-form');
  if (!form) return;
  const msg = document.getElementById('demo-message');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'form-message';

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    if (!data.name || !data.email || !data.course_id) {
      msg.textContent = 'Please fill in name, email, and course.';
      msg.classList.add('error');
      return;
    }

    try {
      await fetchJSON(`${apiBase}/book_demo.php`, {
        method: 'POST',
        body: JSON.stringify(data)
      });
      msg.textContent = 'Thank you! Your demo request has been received.';
      msg.classList.add('success');
      form.reset();
    } catch (err) {
      console.error(err);
      msg.textContent = 'Sorry, there was a problem booking your demo.';
      msg.classList.add('error');
    }
  });
}

function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const msg = document.getElementById('contact-message-status');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    msg.textContent = '';
    msg.className = 'form-message';

    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    if (!data.name || !data.email || !data.message) {
      msg.textContent = 'Please fill in your name, email, and message.';
      msg.classList.add('error');
      return;
    }

    try {
      await fetchJSON(`${apiBase}/contact.php`, {
        method: 'POST',
        body: JSON.stringify(data)
      });
      msg.textContent = 'Thank you! We will get back to you shortly.';
      msg.classList.add('success');
      form.reset();
    } catch (err) {
      console.error(err);
      msg.textContent = 'Sorry, there was a problem submitting your enquiry.';
      msg.classList.add('error');
    }
  });
}

function setYear() {
  const el = document.getElementById('year');
  if (el) {
    el.textContent = new Date().getFullYear();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setYear();
  loadCourses();
  setupDemoForm();
  setupContactForm();
});


