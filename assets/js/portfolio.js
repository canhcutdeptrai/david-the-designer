(function () {
  'use strict';

  var data = window.PORTFOLIO_DATA;
  var i18n = window.PORTFOLIO_I18N || { ui: { en: {}, vi: {} }, vi: {} };
  if (!data) return;

  // ── Ngôn ngữ ─────────────────────────────────────────────
  var LANGS = ['en', 'vi'];
  var LANG_KEY = 'portfolio-lang';
  var lang = readLang();
  var activeFilter = 'all';

  function readLang() {
    var fromUrl = new URLSearchParams(window.location.search).get('lang');
    if (LANGS.indexOf(fromUrl) !== -1) return fromUrl;
    try {
      var saved = window.localStorage.getItem(LANG_KEY);
      if (LANGS.indexOf(saved) !== -1) return saved;
    } catch (error) { /* localStorage có thể bị chặn; dùng mặc định */ }
    return 'en';
  }

  function saveLang(value) {
    try { window.localStorage.setItem(LANG_KEY, value); } catch (error) { /* bỏ qua */ }
  }

  // Chữ do script sinh ra (header, footer, thẻ, case study)
  function uiIn(code, key) {
    var table = i18n.ui[code] || {};
    return table[key] != null ? table[key] : (i18n.ui.en[key] != null ? i18n.ui.en[key] : key);
  }

  function ui(key) {
    return uiIn(lang, key);
  }

  // Giữ chỗ cho cả hai ngôn ngữ: bản đang chọn hiện ra, bản còn lại nằm chồng lên cùng ô
  // nhưng ẩn (visibility: hidden). Ô luôn rộng và cao bằng bản dài hơn, nên đổi ngôn ngữ
  // không làm bố cục xê dịch. Style: .i18n-stack trong portfolio.css
  function stack(enHtml, viHtml) {
    var current = lang === 'vi' ? viHtml : enHtml;
    if (enHtml === viHtml) return current;
    return '<span class="i18n-stack"><span>' + current + '</span>' +
      '<span class="i18n-alt" aria-hidden="true">' + (lang === 'vi' ? enHtml : viHtml) + '</span></span>';
  }

  function iconHtml(name) {
    return '<span class="material-icons-outlined" aria-hidden="true">' + escapeHtml(name) + '</span>';
  }

  // Nhãn kèm icon: icon nằm trong từng lớp giữ chỗ, nên cụm "nhãn + icon" luôn liền nhau
  function withIcons(html, before, after) {
    return (before ? iconHtml(before) + ' ' : '') + html + (after ? ' ' + iconHtml(after) : '');
  }

  function uiText(key, iconAfter, iconBefore) {
    return stack(
      withIcons(escapeHtml(uiIn('en', key)), iconBefore, iconAfter),
      withIcons(escapeHtml(uiIn('vi', key)), iconBefore, iconAfter)
    );
  }

  // Giá trị trong portfolio-data.js: chuỗi thường hoặc { en, vi }
  function tr(value) {
    if (value && typeof value === 'object' && 'en' in value) {
      return value[lang] != null ? value[lang] : value.en;
    }
    return value;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // Như tr() nhưng trả về HTML đã escape và có giữ chỗ cho ngôn ngữ còn lại
  function text(value) {
    if (value && typeof value === 'object' && 'en' in value) {
      return stack(escapeHtml(value.en), escapeHtml(value.vi != null ? value.vi : value.en));
    }
    return escapeHtml(value);
  }

  // Tag và chip co theo đúng nhãn đang hiện, không giữ chỗ cho ngôn ngữ còn lại
  function plain(value) {
    return escapeHtml(tr(value));
  }

  function each(selector, callback) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), callback);
  }

  // Chữ viết thẳng trong HTML: bản tiếng Anh là nội dung gốc, bản tiếng Việt lấy từ i18n.vi
  var sourceHtml = new WeakMap();
  var sourceAttrs = new WeakMap();

  function translated(key, fallback) {
    return lang === 'vi' && i18n.vi[key] != null ? i18n.vi[key] : fallback;
  }

  function listItems(html) {
    var holder = document.createElement('ul');
    holder.innerHTML = html;
    return Array.prototype.map.call(holder.children, function (item) { return item.innerHTML; });
  }

  // Danh sách: giữ chỗ theo từng dòng <li>, vì <ul> chỉ được chứa <li>
  function stackList(enHtml, viHtml) {
    var en = listItems(enHtml);
    var vi = listItems(viHtml);
    if (en.length !== vi.length) return lang === 'vi' ? viHtml : enHtml;
    return en.map(function (item, index) { return '<li>' + stack(item, vi[index]) + '</li>'; }).join('');
  }

  function applyStaticText() {
    each('[data-i18n]', function (node) {
      if (!sourceHtml.has(node)) sourceHtml.set(node, node.innerHTML);
      var en = sourceHtml.get(node);
      var vi = i18n.vi[node.getAttribute('data-i18n')];
      var before = node.getAttribute('data-i18n-icon-before');
      var after = node.getAttribute('data-i18n-icon');
      var next;
      if (vi == null) vi = en;
      if (node.tagName === 'TITLE' || node.matches('.p-tag, .filter-chip')) next = lang === 'vi' ? vi : en;
      else if (node.tagName === 'UL' || node.tagName === 'OL') next = stackList(en, vi);
      else next = stack(withIcons(en, before, after), withIcons(vi, before, after));
      if (node.innerHTML !== next) node.innerHTML = next;
    });
    each('[data-i18n-attr]', function (node) {
      if (!sourceAttrs.has(node)) sourceAttrs.set(node, {});
      var source = sourceAttrs.get(node);
      node.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var parts = pair.split(':');
        var attr = (parts[0] || '').trim();
        var key = (parts[1] || '').trim();
        if (!attr || !key) return;
        if (!(attr in source)) source[attr] = node.getAttribute(attr) || '';
        // Thuộc tính nhận chữ thuần, nên đổi &amp; trong từ điển về &
        node.setAttribute(attr, translated(key, source[attr]).replace(/&amp;/g, '&'));
      });
    });
  }

  // Mọi trang nằm cùng cấp ở gốc site nên đường dẫn là tên file.
  function pageHref(file) {
    return file;
  }

  function currentPage() {
    var file = window.location.pathname.split('/').pop() || 'index.html';
    return file === '' ? 'index.html' : file;
  }

  // ── Header, footer ───────────────────────────────────────
  function languageSwitch() {
    var labels = { en: 'English', vi: 'Tiếng Việt' };
    return '<div class="lang-switch" role="group" aria-label="' + escapeHtml(ui('lang.label')) + '">' +
      LANGS.map(function (code) {
        return '<button class="lang-option" type="button" data-lang-option="' + code + '" lang="' + code + '" title="' + labels[code] + '" aria-pressed="' + (code === lang ? 'true' : 'false') + '">' +
          '<span aria-hidden="true">' + code.toUpperCase() + '</span><span class="sr-only">' + labels[code] + '</span>' +
        '</button>';
      }).join('') +
    '</div>';
  }

  function renderSiteChrome() {
    var headerHost = document.querySelector('[data-site-header]');
    var footerHost = document.querySelector('[data-site-footer]');
    var routes = [
      { file: 'index.html', key: 'nav.home' },
      { file: 'work.html', key: 'nav.work' },
      { file: 'services.html', key: 'nav.services' },
      { file: 'profile.html', key: 'nav.profile' }
    ];
    var current = currentPage();
    if (current === 'case-study.html') current = 'work.html';

    if (headerHost) {
      headerHost.innerHTML =
        '<header class="site-header">' +
          '<div class="portfolio-wrap site-nav" data-site-nav>' +
            '<a class="site-brand" href="' + pageHref('index.html') + '" aria-label="' + escapeHtml(ui('nav.brand')) + '">' +
              '<span class="site-brand-mark" aria-hidden="true">' + escapeHtml(data.person.initials) + '</span>' +
              '<span class="site-brand-copy"><strong>' + escapeHtml(data.person.name) + '</strong><span>Product · UX · Business · AI</span></span>' +
            '</a>' +
            '<button class="site-nav-menu" type="button" aria-expanded="false" aria-controls="site-navigation" data-nav-toggle>' +
              '<span class="material-icons-outlined" aria-hidden="true">menu</span><span class="sr-only">' + uiText('nav.toggle') + '</span>' +
            '</button>' +
            '<nav class="site-nav-links" id="site-navigation" aria-label="' + escapeHtml(ui('nav.main')) + '">' +
              routes.map(function (route) {
                var active = route.file === current;
                return '<a class="site-nav-link" href="' + pageHref(route.file) + '"' + (active ? ' aria-current="page"' : '') + '>' + uiText(route.key) + '</a>';
              }).join('') +
            '</nav>' +
            languageSwitch() +
            '<a class="p-button primary" href="' + pageHref('contact.html') + '"' + (current === 'contact.html' ? ' aria-current="page"' : '') + '>' + uiText('cta.contact') + '</a>' +
          '</div>' +
        '</header>';
    }

    if (footerHost) {
      footerHost.innerHTML =
        '<footer class="site-footer">' +
          '<div class="portfolio-wrap">' +
            '<div class="site-footer-grid">' +
              '<div><p class="section-kicker">' + uiText('footer.kicker') + '</p><h2>' + uiText('footer.title') + '</h2><p>' + uiText('footer.text') + '</p><div class="portfolio-actions"><a class="p-button primary" href="' + pageHref('contact.html') + '">' + uiText('cta.contact', 'arrow_forward') + '</a></div></div>' +
              '<div><p class="section-kicker">' + uiText('footer.explore') + '</p><ul class="footer-list">' +
                routes.map(function (route) { return '<li><a href="' + pageHref(route.file) + '">' + uiText(route.key) + '</a></li>'; }).join('') +
              '</ul></div>' +
              '<div><p class="section-kicker">' + uiText('footer.contact') + '</p><ul class="footer-list"><li><a href="mailto:' + escapeHtml(data.person.email) + '">' + escapeHtml(data.person.email) + '</a></li><li>' + text(data.person.location) + '</li><li>' + text(data.person.languages) + '</li></ul></div>' +
            '</div>' +
            '<div class="site-footer-bottom"><span>© ' + new Date().getFullYear() + ' ' + escapeHtml(data.person.name) + '</span><span>' + uiText('footer.note') + '</span></div>' +
          '</div>' +
        '</footer>';
    }
  }

  // ── Dự án ────────────────────────────────────────────────
  function projectImage(asset, alt, loading) {
    return '<img src="' + escapeHtml(asset.src) + '" alt="' + escapeHtml(alt) + '"' +
      (asset.width && asset.height ? ' width="' + asset.width + '" height="' + asset.height + '"' : '') +
      ' loading="' + loading + '" decoding="async">';
  }

  function renderVisual(project) {
    if (project.cover) return projectImage(project.cover, '', 'lazy') + '<span class="project-cover-caption">' + uiText('case.illustrative') + '</span>';
    var cells = project.visual === 'control' ? 4 : 3;
    var bars = project.visual === 'api' ? 4 : 2;
    return '<div class="artifact-frame" aria-hidden="true">' +
      '<div class="artifact-bar primary"></div>' +
      Array.from({ length: bars - 1 }).map(function () { return '<div class="artifact-bar"></div>'; }).join('') +
      '<div class="artifact-grid">' + Array.from({ length: cells }).map(function () { return '<div class="artifact-cell"></div>'; }).join('') + '</div>' +
    '</div>';
  }

  function disciplineLabels(project, prefix, reserve) {
    function joined(code) {
      return escapeHtml((project.disciplines || []).map(function (id) { return uiIn(code, prefix + '.' + id); }).join(' · '));
    }
    return reserve ? stack(joined('en'), joined('vi')) : joined(lang);
  }

  function projectCard(project, index, featured) {
    return '<a class="project-card project-card-index-' + (index + 1) + (featured ? ' project-card-featured' : '') + '" href="' + pageHref('case-study.html') + '?project=' + encodeURIComponent(project.slug) + '" data-project-disciplines="' + escapeHtml((project.disciplines || []).join(' ')) + '">' +
      '<div class="project-visual project-visual-' + escapeHtml(project.visual) + (project.cover ? ' project-visual-cover' : '') + '">' + renderVisual(project) + '</div>' +
      '<div class="project-content">' +
        '<div class="project-meta"><span class="project-type">' + text(project.timeframe) + '</span><span class="p-tag">' + disciplineLabels(project, 'short') + '</span></div>' +
        '<h3>' + text(project.title) + '</h3>' +
        '<p>' + text(project.summary) + '</p>' +
        '<span class="project-link">' + uiText('card.view', 'arrow_forward') + '</span>' +
      '</div>' +
    '</a>';
  }

  function renderProjectGrids() {
    each('[data-project-grid]', function (grid) {
      var limit = Number(grid.getAttribute('data-project-limit') || data.projects.length);
      grid.innerHTML = data.projects.slice(0, limit).map(function (project, index) {
        return projectCard(project, index, grid.hasAttribute('data-feature-first') && index === 0);
      }).join('');
    });
    applyProjectFilter();
  }

  function applyProjectFilter() {
    var buttons = document.querySelectorAll('[data-project-filter]');
    if (!buttons.length) return;
    var visible = 0;
    Array.prototype.forEach.call(buttons, function (button) {
      button.setAttribute('aria-pressed', button.getAttribute('data-project-filter') === activeFilter ? 'true' : 'false');
    });
    each('[data-project-disciplines]', function (card) {
      var show = activeFilter === 'all' || (card.getAttribute('data-project-disciplines') || '').split(' ').indexOf(activeFilter) !== -1;
      card.hidden = !show;
      if (show) visible += 1;
    });
    var empty = document.querySelector('[data-project-empty]');
    if (empty) empty.classList.toggle('is-visible', visible === 0);
  }

  // ── Năng lực, kinh nghiệm, hồ sơ ─────────────────────────
  function renderCapabilities() {
    each('[data-capability-grid]', function (grid) {
      grid.innerHTML = data.capabilities.map(function (capability) {
        return '<article class="discipline-card">' +
          '<span class="discipline-card-number">' + escapeHtml(capability.number) + '</span>' +
          '<span class="material-icons-outlined" aria-hidden="true">' + escapeHtml(capability.icon) + '</span>' +
          '<h3>' + text(capability.title) + '</h3>' +
          '<p>' + text(capability.statement) + '</p>' +
          '<div class="tag-list">' + capability.skills.slice(0, 3).map(function (skill) { return '<span class="p-tag">' + plain(skill) + '</span>'; }).join('') + '</div>' +
        '</article>';
      }).join('');
    });
  }

  function renderExperience() {
    each('[data-experience-list]', function (list) {
      list.innerHTML = data.experience.map(function (item) {
        return '<article class="experience-row"><time>' + text(item.period) + '</time><div><h3>' + text(item.title) + '</h3><p class="organization">' + text(item.organization) + '</p></div><p>' + text(item.summary) + '</p></article>';
      }).join('');
    });
  }

  function listMarkup(items) {
    return '<ul>' + (items || []).map(function (item) { return '<li>' + text(item) + '</li>'; }).join('') + '</ul>';
  }

  function renderProfileLists() {
    var mappings = [
      ['[data-education-list]', data.education],
      ['[data-certification-list]', data.certifications],
      ['[data-tool-list]', data.tools],
      ['[data-activity-list]', data.activities]
    ];
    mappings.forEach(function (mapping) {
      each(mapping[0], function (host) {
        host.innerHTML = mapping[1].map(function (item) { return '<li>' + text(item) + '</li>'; }).join('');
      });
    });
  }

  function renderPersonFields() {
    each('[data-person-name]', function (node) { node.textContent = data.person.name; });
    each('[data-person-email]', function (node) { node.textContent = data.person.email; if (node.tagName === 'A') node.href = 'mailto:' + data.person.email; });
  }

  // ── Case study ───────────────────────────────────────────
  function headingHtml(number, label, title, lead) {
    return '<div class="case-heading"><div><p class="section-kicker">' + number + ' · ' + label + '</p><h2>' + title + '</h2></div><p>' + lead + '</p></div>';
  }

  function caseHeading(number, labelKey, titleKey, lead) {
    return headingHtml(number, uiText(labelKey), uiText(titleKey), lead);
  }

  // Một trường song ngữ (hoặc chuỗi) đã có nội dung chưa
  function filled(value) {
    if (!value) return false;
    return typeof value === 'string' ? value.trim() !== '' : !!(value.en || value.vi);
  }

  function hasItems(list) { return !!(list && list.length); }

  // Ô giữ chỗ cho phần chưa có nội dung
  function caseEmpty() {
    return '<p class="case-empty">' + uiText('case.empty') + '</p>';
  }

  // Bối cảnh công khai của dự án: số liệu, các bên, nguồn. Dự án chưa có dữ liệu thì hiện ô giữ chỗ.
  function caseContext(project) {
    var head = '<h3 class="case-subhead">' + uiText('case.publicContext') + '</h3>';
    if (!hasItems(project.facts) && !hasItems(project.parties)) return '<div class="case-context">' + head + caseEmpty() + '</div>';
    return '<div class="case-context">' + head +
      (hasItems(project.facts) ? '<dl class="case-stats">' + project.facts.map(function (fact) {
        return '<div class="case-stat"><dt>' + text(fact.label) + '</dt><dd>' + plain(fact.value) + '</dd></div>';
      }).join('') + '</dl>' : '') +
      (hasItems(project.parties) ? '<h3 class="case-subhead">' + uiText('case.parties') + '</h3><dl class="case-parties">' + project.parties.map(function (party) {
        return '<div><dt>' + escapeHtml(party.name) + '</dt><dd>' + text(party.role) + '</dd></div>';
      }).join('') + '</dl>' : '') +
      (hasItems(project.sources) ? '<p class="case-sources">' + uiText('case.sources') + ' ' + project.sources.map(function (source) {
        return '<a href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener">' + plain(source.label) + '</a>';
      }).join(' · ') + '</p>' : '') +
    '</div>';
  }

  function caseDesignDecisions(decisions) {
    if (!hasItems(decisions)) return '';
    return '<article class="content-card"><h3>' + uiText('case.designDecisions') + '</h3>' +
      '<dl class="case-decision-grid">' + decisions.map(function (decision) {
        return '<div><dt>' + text(decision.title) + '</dt><dd>' + text(decision.detail) + '</dd></div>';
      }).join('') + '</dl></article>';
  }

  // Tab Yêu cầu và Bài toán UX: ba dòng có nhãn cố định, giống nhau ở mọi dự án
  function caseProblem(block, keys, prefix) {
    var rows = keys.filter(function (key) { return block && filled(block[key]); });
    if (!rows.length) return caseEmpty();
    return '<article class="content-card"><dl class="case-decision-grid case-problem-grid">' + rows.map(function (key) {
      return '<div><dt>' + uiText(prefix + key) + '</dt><dd>' + text(block[key]) + '</dd></div>';
    }).join('') + '</dl></article>';
  }

  function caseProcess(process) {
    return '<h3 class="case-subhead">' + uiText('case.processSteps') + '</h3>' +
      '<ol class="case-process-list" role="list">' + process.steps.map(function (step) {
        return '<li class="content-card"><h3>' + text(step.title) + '</h3><p>' + text(step.detail) + '</p>' +
          '<p class="case-process-artifact">' + text(step.artifact) + '</p></li>';
      }).join('') + '</ol>';
  }

  var activeElementChoices = {};

  function caseElementChoices(element, cases) {
    if (element.id === 'signal') {
      return ['on', 'off', 'fault'].map(function (state) {
        var label = ui('case.vis.' + state);
        return { id: state, label: label, content: '<div class="case-element-signal"><span class="case-signal-symbol case-signal-' + state + '" aria-hidden="true">' +
          (state === 'fault' ? '!' : '↓') + '</span><strong>' + escapeHtml(label) + '</strong></div>' };
      });
    }
    var sample = cases.find(function (item) { return item.id === element.caseId; });
    if (!sample) return [];
    if (element.id === 'device') {
      return (sample.layers || []).filter(function (layer) { return layer.device; }).map(function (layer) {
        return { id: layer.id, label: layer.label, content: '<strong class="case-element-device-name">' + text(layer.device.name) + '</strong>' +
          scenarioDeviceFacts(layer.device) };
      });
    }
    var step = (sample.steps || []).find(function (item) { return item.id === element.stepId; });
    if (!step || !step.comparison) return [];
    var fields = scenarioPlanFields(step.comparison);
    return [
      { id: 'compare', label: ui('case.planCompare'), content: scenarioFacts(fields) },
      { id: 'current', label: fields[0].label, content: scenarioFacts([fields[0]]) },
      { id: 'proposed', label: fields[1].label, content: scenarioFacts([fields[1]]) }
    ];
  }

  function caseElementDemo(element, choices) {
    if (!choices.length) return '';
    var active = activeElementChoices[element.id] || choices[0].id;
    return '<div class="case-element-demo" data-element-demo="' + escapeHtml(element.id) + '">' +
      '<div class="case-element-options" role="group" aria-label="' + escapeHtml(tr(element.title)) + '">' +
        choices.map(function (choice) { return chip('data-element-choice', choice.id, choice.label, choice.id === active); }).join('') +
      '</div><div class="case-element-examples" aria-live="polite" aria-atomic="true">' + choices.map(function (choice) {
        return '<div class="case-element-example" data-element-example="' + escapeHtml(choice.id) + '"' +
          (choice.id === active ? '' : ' hidden') + '>' + choice.content + '</div>';
      }).join('') + '</div></div>';
  }

  function caseElements(project) {
    var cases = (project.scenario && project.scenario.cases) || [];
    return '<h3 class="case-subhead">' + uiText('case.elementsTitle') + '</h3><p class="case-sublead">' + uiText('case.elementsLead') + '</p>' +
      '<div class="case-element-grid">' + project.elements.map(function (element) {
        return '<article class="case-element"><div class="case-element-copy"><h3>' + text(element.title) + '</h3><p>' + text(element.detail) + '</p></div>' +
          caseElementDemo(element, caseElementChoices(element, cases)) + '</article>';
      }).join('') + '</div>';
  }

  // Danh mục những gì prototype bao quát; mỗi mục dẫn tới mảng tương ứng trong phần mô phỏng
  function caseInventory(scenario) {
    if (!hasItems(scenario.inventory)) return '';
    return '<h3 class="case-subhead">' + uiText('case.inventory') + '</h3><ul class="case-inventory" role="list">' + scenario.inventory.map(function (item) {
      return '<li class="content-card"><h4>' + text(item.title) + '</h4><p>' + text(item.detail) + '</p>' +
        (item.caseId ? '<button class="filter-chip" type="button" data-scenario-jump="' + escapeHtml(item.caseId) + '">' + uiText('case.inventoryView') + '</button>' : '') + '</li>';
    }).join('') + '</ul>';
  }

  function selectElementExample(button) {
    var demo = button.closest('[data-element-demo]');
    var selected = button.getAttribute('data-element-choice');
    activeElementChoices[demo.getAttribute('data-element-demo')] = selected;
    demo.querySelectorAll('[data-element-choice]').forEach(function (option) {
      option.setAttribute('aria-pressed', option === button ? 'true' : 'false');
    });
    demo.querySelectorAll('[data-element-example]').forEach(function (example) {
      example.hidden = example.getAttribute('data-element-example') !== selected;
    });
  }

  // ── Sơ đồ MINH HOẠ cho mục "Thực tế" ─────────────────────
  // Các sơ đồ dùng chung chiều rộng 700 và các class .mm-* trong portfolio.css.
  // Bố cục, phân vùng, thiết bị và giá trị đều dựng riêng cho trang, không phải dữ liệu dự án.
  var MM_LEFT = 30, MM_ZONE = 110, MM_TUBES = [24, 118];

  function mmX(zone) { return MM_LEFT + zone * MM_ZONE; }

  function mmSvg(alt, body, height) {
    return '<svg class="tunnel-mimic" viewBox="0 0 700 ' + (height || 236) + '" role="img" aria-label="' + escapeHtml(alt) + '">' + body + '</svg>';
  }

  function mmLabel(x, y, value, anchor) {
    return '<text class="mm-label" x="' + x + '" y="' + y + '" text-anchor="' + (anchor || 'middle') + '">' + escapeHtml(value) + '</text>';
  }

  // Nền chung: hai ống hầm (N, S), sáu vùng Z1–Z6
  function mmBase() {
    var out = '';
    for (var zone = 0; zone < 6; zone += 1) out += mmLabel(mmX(zone) + MM_ZONE / 2, 14, 'Z' + (zone + 1));
    MM_TUBES.forEach(function (top, index) {
      out += '<rect class="mm-tube" x="' + MM_LEFT + '" y="' + top + '" width="' + (MM_ZONE * 6) + '" height="72" rx="10"/>';
      [24, 48].forEach(function (dy) { out += '<line class="mm-lane" x1="' + (MM_LEFT + 8) + '" x2="' + (MM_LEFT + MM_ZONE * 6 - 8) + '" y1="' + (top + dy) + '" y2="' + (top + dy) + '"/>'; });
      for (var i = 1; i < 6; i += 1) out += '<line class="mm-zone" x1="' + mmX(i) + '" x2="' + mmX(i) + '" y1="' + top + '" y2="' + (top + 72) + '"/>';
      out += mmLabel(MM_LEFT - 8, top + 40, index ? 'S' : 'N', 'end');
    });
    return out;
  }

  // Giữ cùng vị trí minh hoạ khi hồ sơ chuyển trạng thái.
  function visualIncident(alt) {
    var zoneStart = mmX(2);
    return mmSvg(alt, mmBase() +
      '<rect class="mm-focus" x="' + zoneStart + '" y="118" width="' + MM_ZONE + '" height="72" rx="8"/>' +
      '<circle class="mm-event-marker" cx="' + (zoneStart + MM_ZONE / 2) + '" cy="154" r="11"/>', 204);
  }

  // Bản đồ hệ thống: cùng một nền, mỗi lớp một nhóm thiết bị. Lớp đang chọn có class is-on.
  function visualMaps(alt, layers) {
    var groups = { vent: '', light: '', power: '', water: '', other: '' };
    MM_TUBES.forEach(function (top, index) {
      var cy = top + 36, dir = index ? -1 : 1;
      // Thông gió: quạt phản lực và hướng gió theo chiều xe
      [0, 2, 4].forEach(function (zone, n) {
        var cx = mmX(zone) + 55;
        groups.vent += '<g class="mm-dev' + (index === 1 && n === 1 ? ' mm-dev-warn' : '') + '"><circle cx="' + cx + '" cy="' + cy + '" r="10"/><line x1="' + (cx - 6) + '" y1="' + (cy - 6) + '" x2="' + (cx + 6) + '" y2="' + (cy + 6) + '"/><line x1="' + (cx + 6) + '" y1="' + (cy - 6) + '" x2="' + (cx - 6) + '" y2="' + (cy + 6) + '"/></g>';
      });
      [1, 3, 5].forEach(function (zone) {
        var ax = mmX(zone) + 55;
        groups.vent += '<path class="mm-flow" d="M' + (ax - 14 * dir) + ' ' + cy + 'H' + (ax + 14 * dir) + 'M' + (ax + 7 * dir) + ' ' + (cy - 6) + 'L' + (ax + 14 * dir) + ' ' + cy + 'L' + (ax + 7 * dir) + ' ' + (cy + 6) + '"/>';
      });
      // Chiếu sáng: dãy đèn hai bên, sáng hơn ở hai vùng gần cửa hầm
      for (var lx = MM_LEFT + 14; lx < MM_LEFT + MM_ZONE * 6 - 14; lx += 22) {
        var edge = lx < mmX(1) || lx > mmX(5);
        [6, 62].forEach(function (dy) { groups.light += '<rect class="mm-lum' + (edge ? '' : ' mm-lum-dim') + '" x="' + lx + '" y="' + (top + dy) + '" width="12" height="4" rx="2"/>'; });
      }
      // Nước: ống chữa cháy dọc ống hầm, họng nước ở ranh giới vùng
      groups.water += '<line class="mm-pipe" x1="' + (MM_LEFT + 10) + '" x2="' + (MM_LEFT + MM_ZONE * 6 - 10) + '" y1="' + (top + 62) + '" y2="' + (top + 62) + '"/>';
      for (var h = 1; h < 6; h += 1) groups.water += '<circle class="mm-dot" cx="' + mmX(h) + '" cy="' + (top + 62) + '" r="4"/>';
      // Thiết bị khác: thanh chắn ở cửa vào của từng ống
      var gate = index ? mmX(6) - 14 : MM_LEFT + 14;
      groups.other += '<line class="mm-gate" x1="' + gate + '" x2="' + gate + '" y1="' + (top + 8) + '" y2="' + (top + 64) + '"/>';
    });
    // Điện: trạm biến áp giữa hai ống, nối bằng một tuyến cáp
    groups.power += '<line class="mm-wire" x1="' + (mmX(0) + 55) + '" x2="' + (mmX(5) + 55) + '" y1="107" y2="107"/>';
    [0, 2.5, 5].forEach(function (zone) {
      var px = mmX(zone) + 55;
      groups.power += '<line class="mm-wire" x1="' + px + '" x2="' + px + '" y1="96" y2="118"/><rect class="mm-dev-solid" x="' + (px - 9) + '" y="98" width="18" height="18" rx="4"/>';
    });
    for (var z = 0; z < 6; z += 1) groups.power += '<circle class="mm-dot" cx="' + (mmX(z) + 55) + '" cy="' + (z % 2 ? 60 : 154) + '" r="4"/>';
    // Nước: bơm thoát nước ở điểm thấp nhất
    groups.water += '<g class="mm-dev"><circle cx="' + mmX(3) + '" cy="107" r="9"/></g>' + '<text class="mm-sign-text" x="' + mmX(3) + '" y="111" text-anchor="middle">P</text>';
    // Thiết bị khác: cửa ngách thoát hiểm giữa hai ống
    for (var d = 1; d < 6; d += 1) groups.other += '<rect class="mm-dev' + (d === 4 ? ' mm-dev-warn' : '') + ' mm-door" x="' + (mmX(d) - 7) + '" y="97" width="14" height="20" rx="3"/>';
    var devicePins = { vent: [mmX(2) + 55, 154], light: [204, 32], power: [mmX(2) + 55, 154], water: [mmX(3), 107], other: [mmX(4), 107] };
    var svg = mmBase();
    layers.forEach(function (layer) {
      var pin = devicePins[layer.id];
      var marker = layer.device && pin ? '<circle class="mm-device-selection" cx="' + pin[0] + '" cy="' + pin[1] + '" r="15"/>' : '';
      svg += '<g class="mm-layer' + (layer.id === activeLayer ? ' is-on' : '') + '" data-scenario-layer-group="' + escapeHtml(layer.id) + '">' +
        (groups[layer.id] || '') + marker + (layer.note ? mmLabel(350, 216, tr(layer.note)) : '') + '</g>';
    });
    return mmSvg(alt, svg);
  }

  // Màn hình lớn và bàn điều hành: cùng một sự kiện, hai mức chi tiết
  function visualWall(alt) {
    var svg = '<rect class="mm-screen" x="30" y="20" width="430" height="170" rx="8"/>';
    [137.5, 245, 352.5].forEach(function (x) { svg += '<line class="mm-zone" x1="' + x + '" x2="' + x + '" y1="20" y2="190"/>'; });
    svg += '<line class="mm-zone" x1="30" x2="460" y1="105" y2="105"/>';
    [40, 68].forEach(function (y) {
      svg += '<rect class="mm-tube" x="48" y="' + y + '" width="394" height="20" rx="6"/><line class="mm-lane" x1="56" x2="434" y1="' + (y + 10) + '" y2="' + (y + 10) + '"/>';
    });
    [80, 150, 215, 330, 400].forEach(function (x, i) { svg += '<rect class="mm-car" x="' + x + '" y="' + (i % 2 ? 75 : 47) + '" width="12" height="6" rx="2"/>'; });
    svg += '<rect class="mm-focus" x="262" y="62" width="60" height="32" rx="6"/><circle class="mm-pulse" cx="292" cy="78" r="7"/><rect class="mm-stopped" x="286" y="75" width="12" height="6" rx="2"/>';
    [0, 1, 2, 3].forEach(function (i) {
      var x = 44 + i * 104;
      svg += '<rect class="mm-tile" x="' + x + '" y="120" width="90" height="56" rx="6"/><circle class="' + (i === 2 ? 'mm-state-warn' : 'mm-state-ok') + '" cx="' + (x + 14) + '" cy="136" r="4"/>' +
        '<rect class="mm-bar" x="' + (x + 26) + '" y="133" width="50" height="6" rx="3"/><rect class="mm-bar" x="' + (x + 12) + '" y="150" width="66" height="5" rx="2.5"/><rect class="mm-bar" x="' + (x + 12) + '" y="162" width="42" height="5" rx="2.5"/>';
    });
    // Bàn điều hành: một module, phóng to vùng đang có sự kiện
    svg += '<path class="mm-link" d="M322 78H490V96H520"/>' +
      '<rect class="mm-screen" x="520" y="46" width="150" height="112" rx="8"/><line class="mm-stand" x1="595" x2="595" y1="158" y2="176"/><line class="mm-stand" x1="568" x2="622" y1="176" y2="176"/>' +
      '<rect class="mm-tube" x="532" y="58" width="126" height="34" rx="6"/><line class="mm-lane" x1="538" x2="652" y1="75" y2="75"/>' +
      '<rect class="mm-stopped" x="580" y="79" width="22" height="9" rx="3"/><rect class="mm-car" x="620" y="62" width="22" height="9" rx="3"/>' +
      '<rect class="mm-bar" x="532" y="104" width="70" height="6" rx="3"/><rect class="mm-bar" x="532" y="118" width="54" height="6" rx="3"/><rect class="mm-bar" x="532" y="132" width="62" height="6" rx="3"/>' +
      '<rect class="mm-dev-solid" x="616" y="126" width="42" height="18" rx="5"/>';
    svg += mmLabel(245, 214, ui('case.vis.wall')) + mmLabel(595, 214, ui('case.vis.desk'));
    return mmSvg(alt, svg);
  }

  // Bảng biển: ba nhóm biển ở hàng trên, trạng thái và kích thước ở hàng dưới
  function visualSigns(alt) {
    function head(x, y, size, cls) { return '<rect class="mm-sign' + (cls ? ' ' + cls : '') + '" x="' + x + '" y="' + y + '" width="' + size + '" height="' + size + '" rx="6"/>'; }
    function arrowDown(cx, cy, cls) { return '<path class="' + cls + '" d="M' + cx + ' ' + (cy - 13) + 'V' + (cy + 12) + 'M' + (cx - 10) + ' ' + (cy + 2) + 'L' + cx + ' ' + (cy + 13) + 'L' + (cx + 10) + ' ' + (cy + 2) + '"/>'; }
    function speed(cx, cy, r, value, size) { return '<circle class="mm-sign mm-speed" cx="' + cx + '" cy="' + cy + '" r="' + r + '" style="stroke-width:' + (r / 5) + 'px"/><text class="mm-sign-text" x="' + cx + '" y="' + (cy + size * .36) + '" text-anchor="middle" style="font-size:' + size + 'px">' + value + '</text>'; }
    var svg = mmLabel(30, 18, ui('case.vis.lanes'), 'start') + mmLabel(262, 18, ui('case.vis.speed'), 'start') + mmLabel(480, 18, ui('case.vis.message'), 'start');
    // Tín hiệu làn: đi thẳng, chuyển làn, đóng làn
    svg += head(30, 30, 56) + arrowDown(58, 58, 'mm-glyph-ok') +
      head(98, 30, 56) + '<path class="mm-glyph-warn" d="M138 46L114 70M114 56V70H128"/>' +
      head(166, 30, 56) + '<path class="mm-glyph-stop" d="M182 46L206 70M206 46L182 70"/>';
    svg += speed(290, 58, 28, 80, 20) + speed(358, 58, 28, 60, 20) + speed(426, 58, 28, 40, 20);
    // Biển thông báo: chữ trên biển giữ tiếng Anh như biển thật
    svg += '<rect class="mm-vms" x="480" y="30" width="190" height="56" rx="6"/><text class="mm-vms-text" x="575" y="54" text-anchor="middle">LANE 2 CLOSED</text><text class="mm-vms-text" x="575" y="72" text-anchor="middle">MERGE LEFT</text>';
    svg += '<line class="mm-zone" x1="30" x2="670" y1="112" y2="112"/>' + mmLabel(30, 134, ui('case.vis.states'), 'start') + mmLabel(350, 134, ui('case.vis.sizes'), 'start');
    // Trạng thái: bật, tắt, lỗi. Hình dạng khác nhau, không chỉ khác màu
    svg += head(30, 146, 48) + arrowDown(54, 170, 'mm-glyph-ok') +
      head(130, 146, 48) + arrowDown(154, 170, 'mm-glyph-off') +
      head(230, 146, 48, 'mm-sign-fault') + '<path class="mm-glyph-stop" d="M254 158V174M254 182V183"/>';
    svg += mmLabel(54, 212, ui('case.vis.on')) + mmLabel(154, 212, ui('case.vis.off')) + mmLabel(254, 212, ui('case.vis.fault'));
    svg += speed(376, 170, 24, 60, 17) + speed(440, 170, 16, 60, 12) + speed(486, 170, 10, 60, 8);
    svg += mmLabel(376, 212, ui('case.vis.wall')) + mmLabel(463, 212, ui('case.vis.desk'));
    return mmSvg(alt, svg);
  }

  // Toàn hệ thống: đường hầm ở giữa, các nhóm thiết bị do cùng một hệ thống quản trị ở hai bên (tối đa tám)
  function visualNetwork(alt, nodes) {
    var svg = '<rect class="mm-focus" x="214" y="24" width="272" height="178" rx="12"/>' + mmLabel(350, 14, ui('case.vis.scope'));
    [86, 126].forEach(function (y, index) {
      svg += '<rect class="mm-tube" x="236" y="' + y + '" width="228" height="26" rx="8"/>' + mmLabel(350, y + 17, index ? 'S' : 'N');
    });
    (nodes || []).slice(0, 8).forEach(function (node, i) {
      var leftSide = i < 4, x = leftSide ? 30 : 530, y = 26 + (i % 4) * 46, cy = y + 18;
      svg += '<line class="mm-link" x1="' + (leftSide ? 170 : 486) + '" x2="' + (leftSide ? 214 : 530) + '" y1="' + cy + '" y2="' + cy + '"/>' +
        '<rect class="mm-tile" x="' + x + '" y="' + y + '" width="140" height="36" rx="8"/>' +
        '<circle class="' + (node.tone === 'alert' ? 'mm-state-warn' : 'mm-state-ok') + '" cx="' + (x + 14) + '" cy="' + cy + '" r="4"/>' +
        mmLabel(x + 24, cy + 3.5, tr(node.label), 'start');
    });
    return mmSvg(alt, svg);
  }

  // Bố cục: cùng một màn hình với điều hướng mở rộng (trái) và thu gọn (phải)
  function visualShell(alt) {
    function frame(x, navW) {
      var w = 305, mapX = x + navW + 10, mapW = w - navW - 20, out = '<rect class="mm-screen" x="' + x + '" y="24" width="' + w + '" height="166" rx="8"/>' +
        '<path class="mm-nav" d="M' + (x + 8) + ' 24H' + (x + navW) + 'V190H' + (x + 8) + 'a8 8 0 0 1-8-8V32a8 8 0 0 1 8-8z"/>';
      for (var i = 0; i < 6; i += 1) {
        var y = 38 + i * 24;
        if (i === 2) out += '<rect class="mm-nav-active" x="' + (x + 5) + '" y="' + (y - 5) + '" width="' + (navW - 10) + '" height="20" rx="5"/>';
        out += '<rect class="' + (i === 2 ? 'mm-dev-solid' : 'mm-bar-strong') + '" x="' + (x + 10) + '" y="' + y + '" width="10" height="10" rx="3"/>';
        if (navW > 40) out += '<rect class="mm-bar-strong" x="' + (x + 28) + '" y="' + (y + 2) + '" width="' + (i % 2 ? 40 : 50) + '" height="6" rx="3"/>';
      }
      [44, 84].forEach(function (y) {
        out += '<rect class="mm-tube" x="' + mapX + '" y="' + y + '" width="' + mapW + '" height="28" rx="8"/><line class="mm-lane" x1="' + (mapX + 6) + '" x2="' + (mapX + mapW - 6) + '" y1="' + (y + 14) + '" y2="' + (y + 14) + '"/>';
      });
      out += '<circle class="mm-pulse" cx="' + (mapX + mapW * .6) + '" cy="98" r="7"/><circle class="mm-state-warn" cx="' + (mapX + mapW * .6) + '" cy="98" r="4"/>';
      out += '<rect class="mm-tile" x="' + mapX + '" y="126" width="' + mapW + '" height="52" rx="6"/><circle class="mm-state-warn" cx="' + (mapX + 14) + '" cy="142" r="4"/>' +
        '<rect class="mm-bar" x="' + (mapX + 26) + '" y="139" width="' + (mapW * .4) + '" height="6" rx="3"/><rect class="mm-bar" x="' + (mapX + 12) + '" y="156" width="' + (mapW * .7) + '" height="5" rx="2.5"/><rect class="mm-bar" x="' + (mapX + 12) + '" y="167" width="' + (mapW * .5) + '" height="5" rx="2.5"/>';
      return out;
    }
    return mmSvg(alt, frame(30, 92) + frame(365, 30) + mmLabel(182, 214, ui('case.vis.navOpen')) + mmLabel(517, 214, ui('case.vis.navCompact')));
  }

  function scenarioVisual(item) {
    var alt = tr(item.alt) || '';
    if (item.visual === 'shell') return visualShell(alt);
    if (item.visual === 'wall') return visualWall(alt);
    if (item.visual === 'signs') return visualSigns(alt);
    if (item.visual === 'maps') return visualMaps(alt, item.layers || []);
    if (item.visual === 'incident') return visualIncident(alt);
    if (item.visual === 'network') return visualNetwork(alt, item.nodes);
    return '';
  }

  // Giữ mảng việc, lớp bản đồ và bước minh hoạ qua các lần dựng lại trang.
  var activeCase = null, activeLayer = null, activeStep = null;

  function chip(attr, id, label, pressed) {
    return '<button class="filter-chip" type="button" ' + attr + '="' + escapeHtml(id) + '" aria-pressed="' + (pressed ? 'true' : 'false') + '">' + plain(label) + '</button>';
  }

  function scenarioFacts(fields) {
    return '<dl class="scenario-facts">' + fields.map(function (field) {
      return '<div><dt>' + text(field.label) + '</dt><dd>' + text(field.value) + '</dd></div>';
    }).join('') + '</dl>';
  }

  function scenarioDeviceFacts(device) {
    return scenarioFacts([
      { label: { en: uiIn('en', 'case.deviceArea'), vi: uiIn('vi', 'case.deviceArea') }, value: device.area },
      { label: { en: uiIn('en', 'case.deviceState'), vi: uiIn('vi', 'case.deviceState') }, value: device.state }
    ]);
  }

  function scenarioPlanFields(comparison) {
    return [
      { label: { en: uiIn('en', 'case.planCurrent'), vi: uiIn('vi', 'case.planCurrent') }, value: comparison.current },
      { label: { en: uiIn('en', 'case.planProposed'), vi: uiIn('vi', 'case.planProposed') }, value: comparison.proposed }
    ];
  }

  function scenarioDevices(layers) {
    return layers.filter(function (layer) { return layer.device; }).map(function (layer) {
      var device = layer.device;
      return '<div class="scenario-device" data-scenario-device="' + escapeHtml(layer.id) + '"' + (layer.id === activeLayer ? '' : ' hidden') + '>' +
        '<div><span>' + uiText('case.deviceDetail') + '</span><strong>' + text(device.name) + '</strong></div>' +
        scenarioDeviceFacts(device) + '</div>';
    }).join('');
  }

  function scenarioWalkthrough(steps, visual) {
    if (!steps.some(function (step) { return step.id === activeStep; })) activeStep = steps[0].id;
    return '<div class="scenario-walkthrough" data-scenario-walkthrough>' +
      '<div class="scenario-step-controls" role="group" aria-label="' + escapeHtml(ui('case.walkthroughSteps')) + '">' +
        steps.map(function (step) { return chip('data-scenario-step', step.id, step.name, step.id === activeStep); }).join('') +
      '</div><figure class="scenario-overview">' + visual +
        '<figcaption><span class="scenario-overview-marker" aria-hidden="true"></span>' + uiText('case.eventMarker') + '</figcaption>' +
      '</figure>' +
      '<p class="sr-only" role="status" data-scenario-announcement></p>' +
      steps.map(function (step) {
        var fields = step.comparison ? scenarioPlanFields(step.comparison) : step.fields;
        return '<section class="scenario-stage" data-scenario-stage="' + escapeHtml(step.id) + '" data-stage-announcement="' + escapeHtml(tr(step.status) + '. ' + tr(step.title)) + '"' + (step.id === activeStep ? '' : ' hidden') + '>' +
          '<div><span class="scenario-stage-label">' + plain(step.status) + '</span><h4>' + text(step.title) + '</h4><p>' + text(step.text) + '</p></div>' +
          scenarioFacts(fields) + '</section>';
      }).join('') +
    '</div>';
  }

  function scenarioPanel(item) {
    var visual = scenarioVisual(item);
    var diagram = visual ? '<div class="scenario-scroll">' + visual + '</div>' : '';
    var hasSteps = hasItems(item.steps);
    var story = '<div class="scenario-body' + (hasSteps ? ' scenario-intro' : '') + '">' +
      '<div><h3>' + text(item.title) + '</h3><p>' + text(item.text) + '</p></div>' +
      (hasItems(item.points) ? '<ul class="scenario-points">' + item.points.map(function (point) { return '<li>' + text(point) + '</li>'; }).join('') + '</ul>' : '') +
    '</div>';
    return '<div class="scenario-panel" data-scenario-panel="' + escapeHtml(item.id) + '"' + (item.id === activeCase ? '' : ' hidden') + '>' +
      (hasSteps ? story : '') +
      (visual || hasSteps ? '<div class="scenario-visual">' +
        '<span class="p-tag scenario-flag">' + plain({ en: uiIn('en', 'case.illustrative'), vi: uiIn('vi', 'case.illustrative') }) + '</span>' +
        (hasItems(item.layers) ? '<div class="scenario-layers" role="group" aria-label="' + escapeHtml(ui('case.layers')) + '">' + item.layers.map(function (layer) {
          return chip('data-scenario-layer', layer.id, layer.label, layer.id === activeLayer);
        }).join('') + '</div>' : '') +
        (hasSteps ? scenarioWalkthrough(item.steps, diagram) : diagram) +
        (hasItems(item.layers) ? scenarioDevices(item.layers) : '') +
      '</div>' : '') +
      (hasSteps ? '' : story) +
    '</div>';
  }

  // Phần mô phỏng của mục "Giải pháp": có ở mọi dự án. Thiếu `cases` thì hiện ô giữ chỗ.
  function caseScenario(project) {
    var scenario = project.scenario || {};
    var cases = scenario.cases || [];
    var head = '<h3 class="case-subhead">' + uiText('case.walkthrough') + '</h3>';
    if (!cases.length) return head + caseEmpty();
    if (!cases.some(function (item) { return item.id === activeCase; })) {
      var initial = cases.find(function (item) { return item.id === scenario.initialCase; }) || cases[0];
      activeCase = initial.id;
    }
    cases.forEach(function (item) {
      if (hasItems(item.layers) && !item.layers.some(function (layer) { return layer.id === activeLayer; })) activeLayer = item.layers[0].id;
    });
    return head + '<figure class="case-scenario" id="scenario" tabindex="-1">' +
        (cases.length > 1 ? '<div class="filter-row scenario-tabs" role="group" aria-label="' + escapeHtml(ui('case.cases')) + '">' + cases.map(function (item) {
          return chip('data-scenario-case', item.id, item.name, item.id === activeCase);
        }).join('') + '</div>' : '') +
        cases.map(scenarioPanel).join('') +
        (filled(scenario.caption) ? '<figcaption class="scenario-caption">' + text(scenario.caption) + '</figcaption>' : '') +
      '</figure>';
  }

  // Đổi mảng hoặc đổi lớp bản đồ mà không dựng lại cả trang
  function applyScenarioState() {
    each('[data-scenario-case]', function (node) { node.setAttribute('aria-pressed', node.getAttribute('data-scenario-case') === activeCase ? 'true' : 'false'); });
    each('[data-scenario-panel]', function (node) { node.hidden = node.getAttribute('data-scenario-panel') !== activeCase; });
    each('[data-scenario-layer]', function (node) { node.setAttribute('aria-pressed', node.getAttribute('data-scenario-layer') === activeLayer ? 'true' : 'false'); });
    each('[data-scenario-layer-group]', function (node) { node.classList.toggle('is-on', node.getAttribute('data-scenario-layer-group') === activeLayer); });
    each('[data-scenario-device]', function (node) { node.hidden = node.getAttribute('data-scenario-device') !== activeLayer; });
  }

  function selectScenarioStep(button) {
    activeStep = button.getAttribute('data-scenario-step');
    var walkthrough = button.closest('[data-scenario-walkthrough]');
    walkthrough.querySelectorAll('[data-scenario-step]').forEach(function (node) {
      node.setAttribute('aria-pressed', node === button ? 'true' : 'false');
    });
    walkthrough.querySelectorAll('[data-scenario-stage]').forEach(function (stage) {
      stage.hidden = stage.getAttribute('data-scenario-stage') !== activeStep;
      if (!stage.hidden) walkthrough.querySelector('[data-scenario-announcement]').textContent = stage.getAttribute('data-stage-announcement');
    });
  }

  function renderCaseStudy() {
    var host = document.querySelector('[data-case-study]');
    if (!host) return;
    var requested = new URLSearchParams(window.location.search).get('project');
    var project = data.projects.find(function (item) { return item.slug === requested; }) || data.projects[0];
    // Năm bước cố định cho mọi dự án (docs/CONTENT-GUIDE.md, mục 3)
    var sections = ['business', 'ux', 'approach', 'solution', 'outcomes'];
    function number(id) { return '0' + (sections.indexOf(id) + 1); }
    var scenario = project.scenario || {};
    document.title = tr(project.title) + ui('case.titleSuffix');
    var intro = '<p class="portfolio-eyebrow">' + uiText('case.eyebrow') + ' · ' + text(project.timeframe) + '</p><h1>' + text(project.title) + '</h1><p>' + text(project.summary) + '</p>';
    var hero = project.cover ? '<div class="case-hero-intro"><div class="case-hero-copy">' + intro +
      '</div><figure class="case-hero-image">' + projectImage(project.cover, tr(project.cover.alt), 'eager') +
        '<figcaption>' + text(project.cover.caption) + '</figcaption></figure></div>' : intro;
    host.innerHTML =
      '<header class="case-hero"><div class="portfolio-wrap">' + hero +
        '<dl class="case-facts">' +
          '<div class="case-fact"><dt>' + uiText('case.role') + '</dt><dd>' + text(project.role) + '</dd></div>' +
          '<div class="case-fact"><dt>' + uiText('case.focus') + '</dt><dd>' + disciplineLabels(project, 'focus', true) + '</dd></div>' +
          '<div class="case-fact"><dt>' + uiText('case.timeline') + '</dt><dd>' + text(project.timeframe) + '</dd></div>' +
          '<div class="case-fact"><dt>' + uiText('case.disclosure') + '</dt><dd>' + (project.disclosureValue ? text(project.disclosureValue) : uiText('case.disclosureValue')) + '</dd></div>' +
        '</dl>' +
      '</div></header>' +
      '<section class="portfolio-section"><div class="portfolio-wrap case-layout">' +
        '<nav class="case-index" aria-label="' + escapeHtml(ui('case.nav')) + '"><ol>' +
          sections.map(function (id, index) { return '<li><a href="#' + id + '">0' + (index + 1) + ' · ' + uiText('case.' + id) + '</a></li>'; }).join('') +
        '</ol></nav>' +
        '<div>' +
          '<section class="case-block" id="business">' + caseHeading(number('business'), 'case.business', 'case.businessTitle', text((project.business || {}).text)) +
            caseProblem(project.business, ['context', 'goal', 'constraint'], 'case.biz.') + caseContext(project) + '</section>' +
          '<section class="case-block" id="ux">' + caseHeading(number('ux'), 'case.ux', 'case.uxTitle', text((project.ux || {}).text)) +
            caseProblem(project.ux, ['users', 'task', 'friction'], 'case.uxp.') + '</section>' +
          '<section class="case-block" id="approach">' + headingHtml(number('approach'), uiText('case.approach'),
              project.process ? text(project.process.title) : uiText('case.contributionTitle'),
              project.process ? text(project.process.lead) : uiText('case.contributionLead')) +
            '<article class="content-card"><h3>' + uiText('case.responsibilities') + '</h3>' + listMarkup(project.contributions) + '</article>' +
            (project.process ? caseProcess(project.process) : '') + '</section>' +
          '<section class="case-block" id="solution">' + headingHtml(number('solution'), uiText('case.solution'),
              filled(scenario.title) ? text(scenario.title) : uiText('case.scenarioTitle'),
              filled(scenario.lead) ? text(scenario.lead) : uiText('case.scenarioLead')) +
            caseDesignDecisions(project.designDecisions) +
            (hasItems(project.elements) ? caseElements(project) : '') +
            caseInventory(scenario) +
            caseScenario(project) + '</section>' +
          '<section class="case-block" id="outcomes">' + caseHeading(number('outcomes'), 'case.outcomes', 'case.outcomesTitle', uiText('case.outcomesLead')) + '<article class="content-card"><h3>' + uiText('case.impact') + '</h3>' + listMarkup(project.outcomes) + '</article>' +
            '<h3 class="case-subhead">' + uiText('case.deliverables') + '</h3><div class="tag-list">' + (project.deliverables || []).map(function (item) { return '<span class="p-tag">' + plain(item) + '</span>'; }).join('') + '</div>' +
            '<div class="note-box mt-16">' + text(project.disclosure) + '</div><div class="portfolio-actions"><a class="p-button primary" href="' + pageHref('work.html') + '">' + uiText('case.back', null, 'arrow_back') + '</a></div></section>' +
        '</div>' +
      '</div></section>';
  }

  // ── Chuyển động ──────────────────────────────────────────
  // Style: mục "Chuyển động" trong portfolio.css
  var REVEAL_BLOCKS = '.section-topline, .resume-aside, .case-block';
  var REVEAL_GROUPS = '.project-grid, .discipline-grid, .audience-grid, .experience-list, .service-grid, .engagement-flow';
  // Phần do script dựng chưa từng được vẽ ra, nên hiện dần được cả khi nằm ngay màn hình đầu
  var RENDERED = '[data-project-grid], [data-capability-grid], [data-experience-list], .case-block';
  var reducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  function setupReveals() {
    if (!('IntersectionObserver' in window)) return;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var node = entry.target;
        observer.unobserve(node);
        node.classList.add('in-view');
        // Gỡ class sau khi chạy xong để transition và hover của thẻ trở lại như thường
        window.setTimeout(function () { node.classList.remove('reveal', 'reveal-group', 'in-view'); }, 900);
      });
    }, { rootMargin: '0px 0px -8% 0px' });

    function watch(selector, className) {
      each(selector, function (node) {
        // Phần viết sẵn trong HTML mà đã nằm trong màn hình đầu thì để nguyên, tránh nháy ẩn rồi hiện
        if (!node.matches(RENDERED) && node.getBoundingClientRect().top < window.innerHeight) return;
        node.classList.add(className);
        observer.observe(node);
      });
    }
    watch(REVEAL_BLOCKS, 'reveal');
    watch(REVEAL_GROUPS, 'reveal-group');
  }

  // Hòa mờ giữa hai trạng thái trang (lọc dự án, đổi ngôn ngữ) khi trình duyệt hỗ trợ
  function withTransition(update) {
    if (document.startViewTransition && !reducedMotion.matches) document.startViewTransition(update);
    else update();
  }

  // ── Dựng trang, đổi ngôn ngữ ─────────────────────────────
  function renderAll() {
    document.documentElement.lang = lang;
    applyStaticText();
    renderSiteChrome();
    renderCapabilities();
    renderProjectGrids();
    renderExperience();
    renderCaseStudy();
    renderProfileLists();
    renderPersonFields();
  }

  function setLang(next) {
    if (LANGS.indexOf(next) === -1 || next === lang) return;
    lang = next;
    saveLang(next);
    document.documentElement.classList.add('motion-done');
    withTransition(function () {
      renderAll();
      // Header vừa được dựng lại: trả focus về nút ngôn ngữ đang chọn
      var button = document.querySelector('[data-lang-option="' + next + '"]');
      if (button) button.focus();
    });
  }

  // Một bộ lắng nghe cho cả trang, nên không mất khi header và thẻ được dựng lại
  function handleClick(event) {
    var target = event.target.closest('[data-lang-option], [data-nav-toggle], [data-project-filter], [data-print-profile], [data-scenario-case], [data-scenario-jump], [data-scenario-layer], [data-scenario-step], [data-element-choice]');
    if (!target) return;

    if (target.hasAttribute('data-lang-option')) {
      setLang(target.getAttribute('data-lang-option'));
    } else if (target.hasAttribute('data-nav-toggle')) {
      var nav = document.querySelector('[data-site-nav]');
      var open = nav.getAttribute('data-nav-open') === 'true';
      nav.setAttribute('data-nav-open', open ? 'false' : 'true');
      target.setAttribute('aria-expanded', open ? 'false' : 'true');
      var icon = target.querySelector('.material-icons-outlined');
      if (icon) icon.textContent = open ? 'menu' : 'close';
    } else if (target.hasAttribute('data-project-filter')) {
      activeFilter = target.getAttribute('data-project-filter');
      withTransition(applyProjectFilter);
    } else if (target.hasAttribute('data-scenario-case')) {
      activeCase = target.getAttribute('data-scenario-case');
      withTransition(applyScenarioState);
    } else if (target.hasAttribute('data-scenario-jump')) {
      // Từ danh mục prototype: mở mảng tương ứng rồi đưa phần mô phỏng vào tầm nhìn
      activeCase = target.getAttribute('data-scenario-jump');
      applyScenarioState();
      var figure = document.getElementById('scenario');
      if (figure) { figure.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' }); figure.focus({ preventScroll: true }); }
    } else if (target.hasAttribute('data-scenario-layer')) {
      // Lớp bản đồ tự hoà mờ bằng CSS (.mm-layer), không cần chuyển cảnh cả trang
      activeLayer = target.getAttribute('data-scenario-layer');
      applyScenarioState();
    } else if (target.hasAttribute('data-scenario-step')) {
      selectScenarioStep(target);
    } else if (target.hasAttribute('data-element-choice')) {
      selectElementExample(target);
    } else if (target.hasAttribute('data-print-profile')) {
      window.print();
    }
  }

  document.documentElement.lang = lang;
  document.addEventListener('click', handleClick);
  document.addEventListener('DOMContentLoaded', function () {
    renderAll();
    setupReveals();
  });
})();
