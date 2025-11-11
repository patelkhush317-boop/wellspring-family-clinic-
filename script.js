
/* script.js - site interactivity: nav toggle, BMI, form validation, small animations */

/* Wait until DOM ready */
document.addEventListener('DOMContentLoaded', () => {
  // Set footer years in multiple places
  const yrs = document.querySelectorAll('[id^=year]');
  yrs.forEach(el => el.textContent = new Date().getFullYear());

  // NAV TOGGLE for small screens
  const navToggle = document.querySelectorAll('.nav-toggle');
  navToggle.forEach(btn => {
    btn.addEventListener('click', () => {
      const nav = document.getElementById('main-nav');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });
  });

  // Simple scroll 'fade in' effect for elements with .card or .service
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = 1;
        e.target.style.transform = 'translateY(0)';
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.card, .service').forEach(el => {
    el.style.opacity = 0;
    el.style.transform = 'translateY(12px)';
    observer.observe(el);
  });

  /* BMI Calculator */
  const bmiForm = document.getElementById('bmi-form');
  if (bmiForm) {
    const resultEl = document.getElementById('bmi-result');
    bmiForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const h = parseFloat(document.getElementById('height').value);
      const w = parseFloat(document.getElementById('weight').value);
      if (!h || !w || h <= 0 || w <= 0) {
        resultEl.textContent = 'Please enter valid height and weight.';
        resultEl.className = 'bmi-result error';
        return;
      }
      const heightM = h / 100;
      const bmi = w / (heightM * heightM);
      const bmiRounded = Math.round(bmi * 10) / 10;
      let category = '';
      if (bmi < 18.5) category = 'Underweight';
      else if (bmi < 25) category = 'Normal weight';
      else if (bmi < 30) category = 'Overweight';
      else category = 'Obese';

      resultEl.textContent = `Your BMI is ${bmiRounded} — ${category}.`;
      resultEl.className = 'bmi-result success';
    });

    const resetBtn = document.getElementById('bmi-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        bmiForm.reset();
        const r = document.getElementById('bmi-result');
        if (r) { r.textContent = ''; }
      });
    }
  }

  /* Appointment form validation and simulated submission */
  const apptForm = document.getElementById('appointment-form');
  if (apptForm) {
    const apptFeedback = document.getElementById('appointment-feedback');
    apptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      apptFeedback.textContent = '';
      apptFeedback.className = 'form-feedback';

      const fullname = document.getElementById('fullname').value.trim();
      const email = document.getElementById('email').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const date = document.getElementById('appt-date').value;

      if (!fullname || !email || !phone || !date) {
        apptFeedback.textContent = 'Please complete all required fields.';
        apptFeedback.classList.add('error');
        return;
      }

      // simple date check: cannot book in the past
      const chosen = new Date(date);
      const today = new Date();
      today.setHours(0,0,0,0);
      if (chosen < today) {
        apptFeedback.textContent = 'Please choose a future date for the appointment.';
        apptFeedback.classList.add('error');
        return;
      }

      // Simulated success (no backend connected)
      apptFeedback.textContent = 'Thank you! Your appointment request has been received. We will contact you to confirm.';
      apptFeedback.classList.add('success');
      apptForm.reset();
    });
  }

  /* Contact form simulated submit */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const contactFeedback = document.getElementById('contact-feedback');
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactFeedback.textContent = '';
      contactFeedback.className = 'form-feedback';

      const name = document.getElementById('c-name').value.trim();
      const email = document.getElementById('c-email').value.trim();
      const message = document.getElementById('c-message').value.trim();
      if (!name || !email || !message) {
        contactFeedback.textContent = 'Please fill all fields before sending.';
        contactFeedback.classList.add('error');
        return;
      }

      contactFeedback.textContent = 'Thanks — your message has been received. We will reply within 2 business days.';
      contactFeedback.classList.add('success');
      contactForm.reset();
    });
  }

  // Accessibility: close nav when link clicked (mobile)
  document.querySelectorAll('.main-nav a').forEach(a => {
    a.addEventListener('click', () => {
      const nav = document.getElementById('main-nav');
      nav.classList.remove('open');
      document.querySelectorAll('.nav-toggle').forEach(btn => btn.setAttribute('aria-expanded','false'));
    });
  });
});