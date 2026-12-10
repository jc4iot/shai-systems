'use strict';

// Report contact intent without sending phone numbers, email addresses or message text.
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const isPhone = link.protocol === 'tel:';
  const isWhatsApp = link.hostname === 'wa.me';
  if (isPhone || isWhatsApp) {
    window.gtag?.('event', isPhone ? 'phone_click' : 'whatsapp_click', {
      page_lang: document.documentElement.lang,
      click_location: link.dataset.telLocation || link.dataset.waLocation ||
        link.closest('section[id]')?.id || link.closest('nav, footer, header, article, aside')?.localName || 'page'
    });
  }
});

const englishForm = document.getElementById('english-lead-form');
if (englishForm) {
  const status = document.getElementById('english-delivery-status');
  const submit = englishForm.querySelector('[type="submit"]');
  englishForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    status.textContent = 'Sending your details…';
    try {
      const response = await fetch(englishForm.action, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(englishForm)
      });
      if (!response.ok) throw new Error('Submission failed');
    } catch {
      status.textContent = 'Your details were not sent. Try again, call us or open WhatsApp.';
      submit.disabled = false;
      return;
    }
    englishForm.hidden = true;
    status.textContent = 'Details sent. We will contact you as soon as possible.';
    window.gtag?.('event', 'generate_lead', { contact_method: 'form', page_lang: 'en' });
  });
}
