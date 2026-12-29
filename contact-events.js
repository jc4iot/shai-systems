'use strict';

function bindLeadForm(form, status, messages) {
  const submit = form.querySelector('[type="submit"]');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled || form.hidden) return;

    submit.disabled = true;
    window.ShaiAnalytics?.formSubmitAttempt(form);
    status.textContent = messages.sending;
    let failureCode;
    try {
      const response = await fetch(form.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form)
      });
      if (!response.ok) failureCode = response.status >= 500 ? 'http_5xx' : 'http_4xx';
    } catch {
      failureCode = 'network';
    }

    if (failureCode) {
      window.ShaiAnalytics?.formSubmitFail(form, failureCode);
      status.textContent = messages.failure;
      submit.disabled = false;
      return;
    }

    form.hidden = true;
    status.textContent = messages.success;
    if (status.hasAttribute('tabindex')) status.focus();
    window.ShaiAnalytics?.generateLead(form);
  });
}

const englishForm = document.getElementById('english-lead-form');
if (englishForm) {
  bindLeadForm(englishForm, document.getElementById('english-delivery-status'), {
    sending: 'Sending your details…',
    failure: 'Your details were not sent. Try again, call us or open WhatsApp.',
    success: 'Details sent. We will contact you as soon as possible.'
  });
}

const cinemaForm = document.querySelector('[data-cinema-lead]');
const cinemaStatus = document.getElementById('cinema-delivery-status');
if (cinemaForm && cinemaStatus) {
  bindLeadForm(cinemaForm, cinemaStatus, cinemaStatus.dataset);
}
