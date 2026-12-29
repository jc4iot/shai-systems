(function () {
  'use strict';

  const GTM_ID = 'GTM-58QLD8WV';
  const ALLOWED_EVENTS = new Set([
    'page_view', 'scroll_depth', 'cta_click', 'phone_click', 'whatsapp_click',
    'form_start', 'form_field_complete', 'form_error', 'form_submit_attempt',
    'form_submit_fail', 'generate_lead'
  ]);
  const ALLOWED_PARAMS = new Set([
    'page_lang', 'page_type', 'service', 'category', 'cta_id', 'cta_location',
    'cta_type', 'scroll_percent', 'form_id', 'field_name', 'error_code',
    'contact_method'
  ]);
  const ERROR_CODES = new Set(['required', 'invalid', 'http_4xx', 'http_5xx', 'network', 'unknown']);
  const FIELD_NAMES = new Set(['first_name', 'phone', 'email', 'service', 'message', 'privacy', 'contact_preference', 'unknown']);
  const fired = new Set();
  const formStates = new WeakMap();

  window.dataLayer = window.dataLayer || [];


  const QA_STORAGE_KEY = 'shai_analytics_internal';
  const QA_ON = '#shai-qa=on';
  const QA_OFF = '#shai-qa=off';

  function internalTrafficEnabled() {
    const command = location.hash;
    if (command === QA_ON || command === QA_OFF) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
    try {
      if (command === QA_ON) localStorage.setItem(QA_STORAGE_KEY, '1');
      if (command === QA_OFF) localStorage.removeItem(QA_STORAGE_KEY);
      return localStorage.getItem(QA_STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  }

  function showInternalTrafficControl(isEnglish) {
    const notice = document.createElement('p');
    notice.className = 'container';
    notice.lang = isEnglish ? 'en' : 'he';
    notice.append(isEnglish ? 'Internal analytics testing is on. ' : 'סימון תעבורה פנימית מופעל. ');
    const disable = document.createElement('a');
    disable.href = QA_OFF;
    disable.textContent = isEnglish ? 'Turn off internal testing' : 'כיבוי סימון תעבורה פנימית';
    notice.append(disable);
    const main = document.querySelector('main') || document.body;
    main.append(notice);
  }

  function cleanToken(value, fallback = '') {
    const token = String(value || '').toLowerCase().trim().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 80);
    return token || fallback;
  }

  function pageContext() {
    const parts = location.pathname.split('/').filter(Boolean);
    const isEnglish = parts[0] === 'en' || document.documentElement.lang.toLowerCase().startsWith('en');
    const offset = isEnglish ? 1 : 0;
    const first = parts[offset] || 'home';
    const services = new Set(['security-cameras', 'alarm-systems', 'smart-home', 'intercom', 'audio', 'network', 'home-cinema']);
    let pageType = 'page';
    let service = '';
    let category = '';
    if (first === 'home') pageType = 'home';
    else if (first === 'knowledge') {
      category = cleanToken(parts[offset + 1] || 'index');
      pageType = document.body?.classList.contains('knowledge-article') || parts.length - offset > 2
        ? 'knowledge_article'
        : (category === 'index' ? 'knowledge_index' : 'knowledge_category');
    } else if (services.has(first)) {
      pageType = 'service';
      service = cleanToken(first);
    } else if (first === 'privacy') pageType = 'privacy';
    else if (first.includes('accessibility')) pageType = 'accessibility';
    return { page_lang: isEnglish ? 'en' : 'he', page_type: pageType, service, category };
  }

  function push(event, params = {}) {
    if (!ALLOWED_EVENTS.has(event)) return false;
    const payload = { event };
    for (const key of ALLOWED_PARAMS) payload[key] = null;
    for (const [key, value] of Object.entries(params)) {
      if (!ALLOWED_PARAMS.has(key) || value === '' || value === null || value === undefined) continue;
      payload[key] = typeof value === 'number' ? value : String(value).slice(0, 100);
    }
    window.dataLayer.push(payload);
    return true;
  }

  function once(key, event, params) {
    if (fired.has(key)) return false;
    fired.add(key);
    return push(event, params);
  }

  function locationName(element) {
    const region = element.closest('[data-analytics-location], section[id], nav, header, footer, main, article, aside');
    return cleanToken(region?.dataset.analyticsLocation || region?.id || region?.localName, 'page');
  }

  function ctaId(element, type) {
    if (type === 'phone' || type === 'whatsapp') return `${type}_${locationName(element)}`;
    const destination = element instanceof HTMLAnchorElement ? new URL(element.href, location.href) : null;
    const knownFragments = new Set(['main-content', 'services', 'why', 'gallery', 'faq', 'contact', 'planning']);
    const safeFragment = destination && knownFragments.has(destination.hash.slice(1)) ? destination.hash : '';
    const destinationPath = destination?.origin === location.origin ? `${destination.pathname}${safeFragment}` : '';
    return cleanToken(
      element.dataset.ctaId || element.dataset.cta || element.id ||
      element.dataset.knowledgeCta || destinationPath || `${type}_${locationName(element)}`,
      `${type}_link`
    );
  }

  function fieldName(field) {
    const raw = `${field.id || ''} ${field.name || ''}`.toLowerCase();
    if (/fname|full.?name|שם/.test(raw)) return 'first_name';
    if (/phone|tel|טלפון/.test(raw)) return 'phone';
    if (/email|mail|אימייל/.test(raw)) return 'email';
    if (/service|שירות/.test(raw)) return 'service';
    if (/message|details|הודעה|פרטים/.test(raw)) return 'message';
    if (/privacy|פרטיות/.test(raw)) return 'privacy';
    if (/contact|חזרה_אליך/.test(raw)) return 'contact_preference';
    return 'unknown';
  }

  function formId(form) {
    return cleanToken(form.id, pageContext().page_lang === 'en' ? 'lead_form_en' : 'lead_form_he');
  }

  function stateFor(form) {
    if (!formStates.has(form)) formStates.set(form, { started: false, completed: new Set(), accepted: false });
    return formStates.get(form);
  }

  function trackFormStart(form) {
    const state = stateFor(form);
    if (state.started) return;
    state.started = true;
    push('form_start', { ...pageContext(), form_id: formId(form) });
  }

  function trackField(field) {
    const form = field.form;
    if (!form) return;
    const name = fieldName(field);
    const state = stateFor(form);
    const hasValue = field.type === 'checkbox' || field.type === 'radio' ? field.checked : String(field.value || '').trim() !== '';
    if (!hasValue || state.completed.has(name) || !FIELD_NAMES.has(name)) return;
    state.completed.add(name);
    push('form_field_complete', { ...pageContext(), form_id: formId(form), field_name: name });
  }

  const api = {
    push,
    formStart: trackFormStart,
    formFieldComplete: trackField,
    formError(form, field, code = 'invalid') {
      const target = typeof form === 'string' ? document.getElementById(form) : form;
      const normalizedField = typeof field === 'string' ? fieldName({ id: field, name: field }) : fieldName(field || {});
      if (!target) return;
      push('form_error', {
        ...pageContext(), form_id: formId(target),
        field_name: FIELD_NAMES.has(normalizedField) ? normalizedField : 'unknown',
        error_code: ERROR_CODES.has(code) ? code : 'unknown'
      });
    },
    formSubmitAttempt(form) {
      if (!form) return;
      trackFormStart(form);
      push('form_submit_attempt', { ...pageContext(), form_id: formId(form) });
    },
    formSubmitFail(form, code = 'unknown') {
      if (!form) return;
      push('form_submit_fail', { ...pageContext(), form_id: formId(form), error_code: ERROR_CODES.has(code) ? code : 'unknown' });
    },
    generateLead(form) {
      if (!form) return;
      const state = stateFor(form);
      if (state.accepted) return;
      state.accepted = true;
      push('generate_lead', { ...pageContext(), form_id: formId(form), contact_method: 'form' });
    }
  };
  Object.defineProperty(window, 'ShaiAnalytics', { value: Object.freeze(api), configurable: false });

  function loadGtm() {
    const hostAllowed = location.hostname === 'shai-systems.com' || location.hostname === 'www.shai-systems.com';
    if (!hostAllowed && window.__SH_ANALYTICS_DEBUG__ !== true) return;
    if (document.querySelector(`script[data-gtm-id="${GTM_ID}"]`)) return;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    script.dataset.gtmId = GTM_ID;
    document.head.appendChild(script);
  }

  function init() {
    const context = pageContext();
    if (internalTrafficEnabled()) {
      window.dataLayer.push({ shai_traffic_type: 'internal' });
      showInternalTrafficControl(context.page_lang === 'en');
    }
    // A fragment-only navigation needs a fresh document and Google tag state.
    window.addEventListener('hashchange', () => {
      if (location.hash === QA_ON || location.hash === QA_OFF) location.reload();
    });
    once('page_view', 'page_view', context);
    loadGtm();

    const thresholds = [25, 50, 75, 90];
    const checkScroll = () => {
      const maximum = document.documentElement.scrollHeight - window.innerHeight;
      if (maximum <= 1) return;
      const percent = Math.max(0, Math.min(100, Math.round((window.scrollY / maximum) * 100)));
      for (const threshold of thresholds) {
        if (percent >= threshold) once(`scroll_${threshold}`, 'scroll_depth', { ...context, scroll_percent: threshold });
      }
    };
    window.addEventListener('scroll', checkScroll, { passive: true });

    document.addEventListener('click', event => {
      const link = event.target.closest('a[href], button[data-cta], button[data-knowledge-cta]');
      if (!link) return;
      const href = link instanceof HTMLAnchorElement ? link.href : '';
      const isPhone = href.startsWith('tel:');
      const isWhatsApp = href && (new URL(href, location.href).hostname === 'wa.me' || link.hasAttribute('data-wa'));
      const locationId = locationName(link);
      if (isPhone || isWhatsApp) {
        const type = isPhone ? 'phone' : 'whatsapp';
        push(isPhone ? 'phone_click' : 'whatsapp_click', {
          ...context, contact_method: type, cta_id: ctaId(link, type), cta_location: locationId, cta_type: type
        });
        return;
      }
      const isTrackedCta = link.hasAttribute('data-cta') || link.hasAttribute('data-knowledge-cta') ||
        link.classList.contains('btn') || link.classList.contains('knowledge-card') ||
        link.classList.contains('knowledge-category') || link.hasAttribute('data-journey') || link.getAttribute('role') === 'option';
      if (!isTrackedCta) return;
      const type = link.hasAttribute('data-journey') ? 'knowledge_journey' :
        (link.classList.contains('knowledge-card') ? 'knowledge_article' :
          (link.classList.contains('knowledge-category') || link.getAttribute('role') === 'option' ? 'knowledge_category' : 'link'));
      push('cta_click', { ...context, cta_id: ctaId(link, type), cta_location: locationId, cta_type: type });
    });

    document.addEventListener('focusin', event => {
      if (event.target.form) trackFormStart(event.target.form);
    });
    document.addEventListener('change', event => trackField(event.target));
    document.addEventListener('focusout', event => trackField(event.target));
    document.addEventListener('invalid', event => {
      if (!event.target.form) return;
      api.formError(event.target.form, event.target, event.target.validity?.valueMissing ? 'required' : 'invalid');
    }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
