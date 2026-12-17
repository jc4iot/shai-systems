'use strict';

const Knowledge = {
  index: null,
  loading: null,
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
  tokens(value) {
    const stop = new Set(['של', 'עם', 'את', 'או', 'על', 'מה', 'איך', 'יש', 'זה', 'אם', 'כל', 'גם', 'בלי', 'רק', 'לי', 'האם']);
    return this.normalize(value).split(' ').filter(token => token.length > 1 && !stop.has(token));
  },
  async load() {
    if (this.index) return this.index;
    if (!this.loading) this.loading = fetch('/knowledge/search-index.json', { credentials: 'same-origin' }).then(response => {
      if (!response.ok) throw new Error(`Search index ${response.status}`);
      return response.json();
    }).then(index => (this.index = index));
    return this.loading;
  },
  score(item, query) {
    const normalized = this.normalize(query);
    const queryTokens = this.tokens(query);
    if (!normalized || !queryTokens.length) return 0;
    const title = this.normalize(item.t);
    const summary = this.normalize(item.s);
    const aliases = item.a.map(alias => this.normalize(alias));
    const category = this.normalize(item.c);
    const domainRules = [
      { terms: ['מצלמה', 'מצלמות'], category: 'מצלמות אבטחה' },
      { terms: ['אזעקה', 'אזעקות'], category: 'אזעקות וגילוי' },
      { terms: ['אינטרקום'], category: 'אינטרקום ובקרת כניסה' },
      { terms: ['וייפיי', 'אינטרנט', 'wi fi'], category: 'תקשורת ורשת' },
      { terms: ['בית חכם', 'חשמל חכם'], category: 'בית חכם' },
      { terms: ['אודיו', 'רמקול', 'רמקולים', 'מוזיקה'], category: 'אודיו ומולטימדיה' },
    ];
    const requestedDomain = domainRules.find(rule => rule.terms.some(term => normalized.includes(term)));
    if (requestedDomain && category !== this.normalize(requestedDomain.category)) return 0;
    const priceTerms = ['מחיר', 'עלות', 'עולה'];
    if (priceTerms.some(term => normalized.includes(term)) && !priceTerms.some(term => title.includes(term) || aliases.some(alias => alias.includes(term)))) return 0;
    let score = aliases.includes(normalized) ? 120 : 0;
    if (title === normalized) score += 140;
    if (title.includes(normalized)) score += 55;
    if (aliases.some(alias => alias.includes(normalized) || normalized.includes(alias))) score += 70;
    for (const token of queryTokens) {
      if (title.includes(token)) score += 16;
      if (aliases.some(alias => alias.includes(token))) score += 14;
      if (summary.includes(token)) score += 5;
    }
    const matched = queryTokens.filter(token => title.includes(token) || summary.includes(token) || aliases.some(alias => alias.includes(token))).length;
    if (matched / queryTokens.length < 0.5) return 0;
    return score + matched * 4;
  },
  render(results, query, container) {
    const count = results.length;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: count ? 'knowledge_search' : 'knowledge_no_results', query_length: query.length, result_count: count });
    if (!count) {
      container.innerHTML = `<div class="knowledge-empty"><h3>לא מצאנו מדריך שעונה בדיוק על השאלה</h3><p>אפשר לבחור <a href="#categories-title">תחום שמעניין אתכם</a> או <a href="/#contact">לשאול אותנו ישירות</a>.</p></div>`;
      return;
    }
    container.innerHTML = `<p class="knowledge-results-count">מצאנו ${count} מדריכים</p><div class="knowledge-result-list">${results.map(({ item }) => `<a href="${item.u}"><span>${item.c}</span><strong>${item.t}</strong><p>${item.s}</p></a>`).join('')}</div>`;
  },
  initSearch() {
    const form = document.querySelector('[data-knowledge-search]');
    if (!form) return;
    const input = form.querySelector('input[type="search"]');
    const results = document.querySelector('[data-search-results]');
    input.addEventListener('focus', () => this.load().catch(() => {}), { once: true });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const query = input.value.trim();
      if (!query) { results.innerHTML = '<p class="knowledge-empty">כתבו שאלה כדי שנוכל לחפש מדריך מתאים.</p>'; return; }
      results.innerHTML = '<p class="knowledge-loading">רגע, בודקים במדריכים…</p>';
      try {
        const index = await this.load();
        const ranked = index.map(item => ({ item, score: this.score(item, query) })).filter(result => result.score >= 20).sort((a, b) => b.score - a.score).slice(0, 5);
        this.render(ranked, query, results);
      } catch {
        results.innerHTML = '<p class="knowledge-empty">החיפוש לא נטען. אפשר לעבור למדורים שמופיעים בהמשך העמוד.</p>';
      }
    });
  },
  initJourneys() {
    const grid = document.querySelector('[data-guide-grid]');
    if (!grid) return;
    const status = document.querySelector('[data-guide-filter-status]');
    document.querySelectorAll('[data-journey]').forEach(link => link.addEventListener('click', () => {
      const journey = link.dataset.journey;
      const cards = [...grid.children];
      cards.forEach(card => { card.hidden = !card.dataset.journeys.includes(journey); });
      status.textContent = `המדריכים שמתאימים לשלב: ${journey}`;
    }));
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
  init() { this.initSearch(); this.initJourneys(); this.initArticle(); },
};

document.addEventListener('DOMContentLoaded', () => Knowledge.init());
