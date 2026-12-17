'use strict';

const Knowledge = {
  normalize(value) {
    return String(value || '')
      .toLocaleLowerCase('he')
      .normalize('NFKD')
      .replace(/[\u0591-\u05C7]/g, '')
      .replace(/[״“”„]/g, '"')
      .replace(/[׳’‘`]/g, "'")
      .replace(/[־–—-]/g, ' ')
      .replace(/[^\p{L}\p{N}\s"']/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  },
  topicMatches(label, aliases, value) {
    const query = this.normalize(value);
    if (!query) return true;
    const ignored = new Set(['כמה', 'של', 'על', 'עם', 'את', 'או', 'how', 'much', 'the', 'a', 'an', 'of', 'for', 'with', 'and', 'or']);
    const queryTokens = query.split(' ').filter(token => token.length > 1 && !ignored.has(token));
    const haystack = this.normalize(`${label} ${aliases}`);
    return haystack.includes(query) || queryTokens.some(token => haystack.includes(token));
  },
  initTopicPicker() {
    const picker = document.querySelector('[data-topic-picker]');
    if (!picker) return;
    const input = picker.querySelector('[role="combobox"]');
    const list = picker.querySelector('[role="listbox"]');
    const options = [...list.querySelectorAll('[role="option"]')];
    const status = picker.querySelector('[data-topic-status]');
    let active = -1;
    let pickerHistoryActive = false;
    let actionAfterClose = null;
    const closeVisual = () => {
      list.hidden = true;
      input.setAttribute('aria-expanded', 'false');
      setActive(-1);
    };
    const finishClose = () => {
      pickerHistoryActive = false;
      closeVisual();
      const action = actionAfterClose;
      actionAfterClose = null;
      action?.();
    };
    const close = action => {
      actionAfterClose = action || null;
      if (pickerHistoryActive) history.back();
      else finishClose();
    };
    const open = () => {
      if (list.hidden && !pickerHistoryActive) {
        history.pushState({ ...history.state, knowledgeTopicPicker: true }, '', location.href);
        pickerHistoryActive = true;
      }
      list.hidden = false;
      input.setAttribute('aria-expanded', 'true');
    };
    const setActive = index => {
      const visible = options.filter(option => !option.parentElement.hidden);
      active = visible.length ? (index + visible.length) % visible.length : -1;
      options.forEach(option => option.setAttribute('aria-selected', 'false'));
      if (active >= 0) {
        visible[active].setAttribute('aria-selected', 'true');
        input.setAttribute('aria-activedescendant', visible[active].id);
      } else input.removeAttribute('aria-activedescendant');
    };
    const filter = () => {
      const query = this.normalize(input.value);
      const matches = options.filter(option => this.topicMatches(option.textContent, option.dataset.topicAliases, query));
      const shown = query && matches.length ? matches : options;
      options.forEach(option => { option.parentElement.hidden = !shown.includes(option); });
      const isHe = document.documentElement.lang === 'he';
      status.textContent = query
        ? (matches.length
          ? (isHe ? `נמצאו ${matches.length} תחומים מתאימים.` : `${matches.length} ${matches.length === 1 ? 'topic matches' : 'topics match'}.`)
          : (isHe ? '' : 'No exact match. Choose a topic from the list.'))
        : '';
      setActive(-1);
      open();
    };
    input.addEventListener('focus', filter);
    input.addEventListener('click', filter);
    input.addEventListener('input', filter);
    input.addEventListener('keydown', event => {
      const visible = options.filter(option => !option.parentElement.hidden);
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        open();
        setActive(active + (event.key === 'ArrowDown' ? 1 : -1));
      } else if (event.key === 'Enter' && active >= 0) {
        event.preventDefault();
        visible[active].click();
      } else if (event.key === 'Escape') {
        close();
      }
    });
    options.forEach(option => option.addEventListener('click', event => {
      event.preventDefault();
      const destination = option.href;
      close(() => location.assign(destination));
    }));
    window.addEventListener('popstate', () => {
      if (pickerHistoryActive) finishClose();
    });
    document.addEventListener('click', event => {
      if (picker.contains(event.target)) return;
      const link = event.target.closest('a[href]');
      if (pickerHistoryActive && link) {
        event.preventDefault();
        const destination = link.href;
        close(() => location.assign(destination));
        return;
      }
      close();
    });
  },
  initJourneys() {
    const grid = document.querySelector('[data-guide-grid]');
    if (!grid) return;
    const title = document.querySelector('[data-guide-title]');
    const reset = document.querySelector('[data-guide-reset]');
    document.querySelectorAll('[data-journey]').forEach(link => link.addEventListener('click', () => {
      const journey = link.dataset.journey;
      const cards = [...grid.children];
      cards.forEach(card => { card.hidden = !card.dataset.journeys.includes(journey); });
      if (document.documentElement.lang === 'he') title.textContent = `מדריכים ל${journey}`;
      else {
        const journeyTitles = {
          'Building and renovating': 'Guides for building and renovation',
          'Choosing and upgrading': 'Guides for choosing or upgrading a system',
          'Existing system': 'Guides for an existing system',
        };
        title.textContent = journeyTitles[journey] || 'Guides for this stage';
      }
      reset.hidden = false;
    }));
    reset?.addEventListener('click', () => {
      [...grid.children].forEach(card => { card.hidden = false; });
      title.textContent = document.documentElement.lang === 'he' ? 'כל המדריכים' : 'All guides';
      reset.hidden = true;
    });
  },
  initMobileMenu() {
    const button = document.querySelector('[data-knowledge-menu-button]');
    const menu = document.querySelector('[data-knowledge-menu]');
    if (!button || !menu) return;
    const isHe = document.documentElement.lang === 'he';
    const close = ({ restoreFocus = false } = {}) => {
      menu.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      button.setAttribute('aria-label', isHe ? 'פתח תפריט' : 'Open menu');
      if (restoreFocus) button.focus();
    };
    const open = () => {
      menu.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      button.setAttribute('aria-label', isHe ? 'סגור תפריט' : 'Close menu');
      menu.querySelector('a')?.focus();
    };
    button.addEventListener('click', () => menu.classList.contains('is-open') ? close() : open());
    menu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => close()));
    document.addEventListener('click', event => {
      if (!menu.classList.contains('is-open') || menu.contains(event.target) || button.contains(event.target)) return;
      close();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && menu.classList.contains('is-open')) close({ restoreFocus: true });
    });
  },
  initArticle() {
    const toc = document.querySelector('[data-article-toc]');
    if (toc) {
      document.querySelectorAll('.knowledge-article-body > section > h2').forEach((heading, index) => {
        heading.id ||= `section-${index + 1}`;
        toc.insertAdjacentHTML('beforeend', `<li><a href="#${heading.id}">${heading.textContent}</a></li>`);
      });
    }
    document.querySelectorAll('[data-print-checklist]').forEach(button => button.addEventListener('click', () => window.print()));
    document.querySelectorAll('[data-knowledge-cta]').forEach(link => link.addEventListener('click', () => {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'knowledge_contact_click', article_id: document.body.dataset.knowledgeArticle || 'index', contact_method: link.dataset.knowledgeCta });
    }));
  },
  init() { this.initTopicPicker(); this.initJourneys(); this.initMobileMenu(); this.initArticle(); },
};

document.addEventListener('DOMContentLoaded', () => Knowledge.init());
