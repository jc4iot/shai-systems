'use strict';

const englishForm = document.getElementById('english-lead-form');
if (englishForm) {
  const status = document.getElementById('english-delivery-status');
  const submit = englishForm.querySelector('[type="submit"]');
  englishForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    window.ShaiAnalytics?.formSubmitAttempt(englishForm);
    submit.disabled = true;
    status.textContent = 'Sending your details…';
    try {
      const response = await fetch(englishForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(englishForm)
      });
      if (!response.ok) {
        window.ShaiAnalytics?.formSubmitFail(englishForm, response.status >= 500 ? 'http_5xx' : 'http_4xx');
        throw new Error('Submission failed');
      }
    } catch (error) {
      if (error.message !== 'Submission failed') window.ShaiAnalytics?.formSubmitFail(englishForm, 'network');
      status.textContent = 'Your details were not sent. Try again, call us or open WhatsApp.';
      submit.disabled = false;
      return;
    }
    englishForm.hidden = true;
    status.textContent = 'Details sent. We will contact you as soon as possible.';
    window.ShaiAnalytics?.generateLead(englishForm);
  });
}
