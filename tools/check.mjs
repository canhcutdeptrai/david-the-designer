#!/usr/bin/env node
// Kiểm tra cấu trúc dự án trước khi commit. Không cần cài gì thêm:
//
//   node tools/check.mjs
//
// LỖI (thoát với mã 1) là thứ làm trang hỏng hoặc hiện sai. CẢNH BÁO là thứ nên dọn.
// Script chỉ đọc file, không sửa gì. Không deploy (khai trong .vercelignore).
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = file => readFileSync(join(root, file), 'utf8');
const errors = [], warnings = [];
const err = (where, msg) => errors.push(`${where}: ${msg}`);
const warn = (where, msg) => warnings.push(`${where}: ${msg}`);

// ── Nạp dữ liệu như trình duyệt nạp ─────────────────────────
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const file of ['assets/js/portfolio-data.js', 'assets/js/i18n.js']) vm.runInContext(read(file), sandbox, { filename: file });
const data = sandbox.window.PORTFOLIO_DATA, i18n = sandbox.window.PORTFOLIO_I18N;
const engine = read('assets/js/portfolio.js');
const pages = readdirSync(root).filter(f => f.endsWith('.html'));

// ── 1. Chuỗi song ngữ ──────────────────────────────────────
// Mọi object có `en` phải có `vi`. Cả hai cùng rỗng nghĩa là chỗ để trống chờ điền.
const isText = v => v && typeof v === 'object' && !Array.isArray(v) && 'en' in v;
function walk(value, path, placeholders) {
  if (isText(value)) {
    const en = String(value.en || '').trim(), vi = String(value.vi || '').trim();
    if (!en && !vi) placeholders.push(path);
    else if (!en || !vi) err(path, `thiếu bản ${en ? 'VI' : 'EN'}`);
    else {
      const ratio = Math.max(en.length, vi.length) / Math.min(en.length, vi.length);
      if (Math.max(en.length, vi.length) > 60 && ratio > 1.35) warn(path, `EN ${en.length} ký tự, VI ${vi.length} ký tự: lệch nhiều, dễ lệch số dòng`);
    }
    return;
  }
  if (Array.isArray(value)) value.forEach((item, i) => walk(item, `${path}[${i}]`, placeholders));
  else if (value && typeof value === 'object') for (const key of Object.keys(value)) walk(value[key], `${path}.${key}`, placeholders);
}

// ── 2. Dự án ───────────────────────────────────────────────
const capabilityIds = data.capabilities.map(c => c.id);
const knownVisuals = [...engine.matchAll(/item\.visual === '([a-z]+)'/g)].map(m => m[1]);
const knownLayers = [...engine.matchAll(/var groups = \{([^}]+)\}/g)].flatMap(m => [...m[1].matchAll(/([a-z]+):/g)].map(k => k[1]));
const PROBLEM = { business: ['text', 'context', 'goal', 'constraint'], ux: ['text', 'users', 'task', 'friction'] };
const slugs = new Set();

for (const project of data.projects) {
  const at = `projects/${project.slug || '?'}`;
  if (!project.slug || !/^[a-z0-9-]+$/.test(project.slug)) err(at, '`slug` phải gồm chữ thường, số và dấu gạch');
  if (slugs.has(project.slug)) err(at, '`slug` bị trùng');
  slugs.add(project.slug);

  for (const field of ['title', 'timeframe', 'role', 'summary', 'disclosure']) if (!project[field]) err(at, `thiếu \`${field}\``);
  for (const field of ['disciplines', 'contributions', 'deliverables', 'outcomes']) {
    if (!Array.isArray(project[field]) || !project[field].length) err(at, `\`${field}\` phải là mảng có ít nhất một dòng`);
  }
  for (const id of project.disciplines || []) if (!capabilityIds.includes(id)) err(at, `disciplines: "${id}" không có trong capabilities (${capabilityIds.join(', ')})`);

  for (const [block, keys] of Object.entries(PROBLEM)) {
    if (!project[block]) { err(at, `thiếu \`${block}\` (tab ${block === 'business' ? '01 Yêu cầu' : '02 Bài toán UX'})`); continue; }
    for (const key of keys) if (!isText(project[block][key]) || !project[block][key].en) err(`${at}.${block}`, `thiếu \`${key}\``);
  }

  if (project.cover) {
    if (!project.cover.src || !existsSync(join(root, project.cover.src))) err(`${at}.cover`, `không tìm thấy ảnh ${project.cover.src}`);
    if (!project.cover.alt || !project.cover.caption) err(`${at}.cover`, 'ảnh bìa cần `alt` và `caption`');
    if (!project.cover.width || !project.cover.height) warn(`${at}.cover`, 'thiếu `width`/`height`, trang sẽ giật khi ảnh tải xong');
  }

  const scenario = project.scenario || {}, cases = scenario.cases || [], caseIds = cases.map(c => c.id);
  if (new Set(caseIds).size !== caseIds.length) err(`${at}.scenario`, '`cases[].id` bị trùng');
  // portfolio.js giữ một lớp bản đồ đang chọn cho cả trang, nên mỗi dự án chỉ một mảng được có `layers`
  if (cases.filter(c => (c.layers || []).length).length > 1) err(`${at}.scenario`, 'chỉ một mảng được có `layers`');
  if (scenario.initialCase && !caseIds.includes(scenario.initialCase)) err(`${at}.scenario`, `initialCase "${scenario.initialCase}" không có trong cases`);
  for (const item of scenario.inventory || []) if (item.caseId && !caseIds.includes(item.caseId)) err(`${at}.scenario.inventory`, `caseId "${item.caseId}" không có trong cases`);
  if (cases.length && !(scenario.caption && scenario.caption.en)) err(`${at}.scenario`, 'có mô phỏng thì phải có `caption` nói rõ đây là minh hoạ');
  for (const item of cases) {
    if (item.visual && !knownVisuals.includes(item.visual)) err(`${at}.scenario.${item.id}`, `visual "${item.visual}" chưa được vẽ trong portfolio.js (có: ${knownVisuals.join(', ')})`);
    if (item.visual && !(item.alt && item.alt.en)) err(`${at}.scenario.${item.id}`, 'sơ đồ cần `alt`');
    for (const layer of item.layers || []) if (!knownLayers.includes(layer.id)) err(`${at}.scenario.${item.id}`, `layer "${layer.id}" chưa được vẽ (có: ${knownLayers.join(', ')})`);
    const stepIds = (item.steps || []).map(s => s.id);
    if (new Set(stepIds).size !== stepIds.length) err(`${at}.scenario.${item.id}`, '`steps[].id` bị trùng');
  }
  for (const element of project.elements || []) {
    if (!element.caseId) continue;
    const target = cases.find(c => c.id === element.caseId);
    if (!target) err(`${at}.elements.${element.id}`, `caseId "${element.caseId}" không có trong cases`);
    else if (element.stepId && !(target.steps || []).some(s => s.id === element.stepId)) err(`${at}.elements.${element.id}`, `stepId "${element.stepId}" không có trong mảng "${element.caseId}"`);
  }

  const placeholders = [];
  walk(project, at, placeholders);
  if (!cases.length) warn(at, 'chưa có mô phỏng (scenario.cases rỗng): trang đang hiện ô "Phần này đang được viết"');
  if (!(project.facts || []).length && !(project.parties || []).length) warn(at, 'chưa có bối cảnh công khai (facts, parties rỗng): trang đang hiện ô giữ chỗ');
}
walk({ person: data.person, capabilities: data.capabilities, experience: data.experience, education: data.education, certifications: data.certifications, tools: data.tools, activities: data.activities }, 'data', []);

// ── 3. Từ điển giao diện ───────────────────────────────────
const en = Object.keys(i18n.ui.en), vi = Object.keys(i18n.ui.vi);
for (const key of en) if (!vi.includes(key)) err('i18n.ui', `khoá "${key}" có ở en, thiếu ở vi`);
for (const key of vi) if (!en.includes(key)) err('i18n.ui', `khoá "${key}" có ở vi, thiếu ở en`);

// Khoá được gọi trong portfolio.js: chuỗi viết thẳng và tiền tố ghép động ('case.vis.' + x)
const used = new Set([...engine.matchAll(/(?:ui|uiText|caseHeading)\((?:[^'()]*?,\s*)?'([a-z][\w.]*)'/gi)].map(m => m[1]));
for (const m of engine.matchAll(/uiIn\('(?:en|vi)',\s*'([\w.]+)'\)/g)) used.add(m[1]);
for (const m of engine.matchAll(/key:\s*'([\w.]+)'/g)) used.add(m[1]);
for (const m of engine.matchAll(/'(case\.[\w.]+)'/g)) used.add(m[1]);
const dynamic = [...engine.matchAll(/'([a-z][\w.]*\.)'\s*(?:\+|\))/g)].map(m => m[1]).concat(['focus.', 'short.', 'case.']);
const sectionKeys = [...engine.matchAll(/var sections = \[([^\]]+)\]/g)].flatMap(m => [...m[1].matchAll(/'(\w+)'/g)].map(k => 'case.' + k[1]));
for (const key of [...used, ...sectionKeys]) if (!key.endsWith('.') && !en.includes(key)) err('portfolio.js', `gọi khoá "${key}" nhưng i18n.ui không có`);
for (const key of en) {
  if (used.has(key) || sectionKeys.includes(key)) continue;
  if (dynamic.some(prefix => prefix !== 'case.' && key.startsWith(prefix))) continue;
  warn('i18n.ui', `khoá "${key}" không còn được portfolio.js gọi`);
}

// Chữ viết thẳng trong HTML
const htmlKeys = new Set();
for (const page of pages) {
  const html = read(page);
  for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) htmlKeys.add(m[1]);
  for (const m of html.matchAll(/data-i18n-attr="([^"]+)"/g)) for (const pair of m[1].split(';')) if (pair.includes(':')) htmlKeys.add(pair.split(':')[1].trim());
  for (const m of html.matchAll(/(?:src|href)="(assets\/[^"]+)"/g)) if (!existsSync(join(root, m[1]))) err(page, `không tìm thấy ${m[1]}`);
  for (const file of ['assets/js/portfolio-data.js', 'assets/js/i18n.js', 'assets/js/portfolio.js']) if (!html.includes(file)) err(page, `chưa nạp ${file}`);
}
for (const key of htmlKeys) if (!(key in i18n.vi)) warn('i18n.vi', `khoá "${key}" dùng trong HTML nhưng chưa có bản tiếng Việt`);
for (const key of Object.keys(i18n.vi)) if (!htmlKeys.has(key)) warn('i18n.vi', `khoá "${key}" không còn trang HTML nào dùng`);

// ── 4. CSS: một nguồn giá trị ──────────────────────────────
const css = { theme: read('assets/css/theme.css'), base: read('assets/css/base.css'), portfolio: read('assets/css/portfolio.css') };
const defined = new Set(Object.values(css).flatMap(text => [...text.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1])));
for (const [name, text] of Object.entries(css)) {
  for (const m of text.matchAll(/var\((--[\w-]+)/g)) if (!defined.has(m[1])) err(`${name}.css`, `dùng biến ${m[1]} chưa được định nghĩa`);
}
const rawColours = [...css.portfolio.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch)\(/gi)];
if (rawColours.length) warn('portfolio.css', `${rawColours.length} chỗ viết mã màu trực tiếp; màu phải lấy từ biến của theme.css`);

// Class do portfolio.js sinh ra mà CSS không có luật nào (bỏ qua class chỉ dùng làm móc)
const cssText = Object.values(css).join('\n');
const classes = new Set([...engine.matchAll(/class="([^"']+)"/g)].flatMap(m => m[1].split(/\s+/)).filter(c => /^[a-z][\w-]*$/.test(c) && !c.endsWith('-')));
for (const name of classes) if (!cssText.includes('.' + name)) warn('portfolio.js', `class "${name}" không có luật CSS nào`);

// ── 5. Skill ───────────────────────────────────────────────
const skillDir = join(root, 'ai/playbook');
if (existsSync(skillDir)) {
  const sources = readFileSync(join(skillDir, 'SOURCES.md'), 'utf8');
  const index = read('ai/PLAYBOOK.md');
  for (const m of index.matchAll(/\]\((playbook\/[^)]+)\)/g)) if (!existsSync(join(root, 'ai', m[1]))) err('ai/PLAYBOOK.md', `link trỏ tới file không có: ${m[1]}`);
  for (const name of readdirSync(skillDir)) {
    const dir = join(skillDir, name);
    if (!statSync(dir).isDirectory()) continue;
    const file = join(dir, 'SKILL.md');
    if (!existsSync(file)) { err(`ai/playbook/${name}`, 'thiếu SKILL.md'); continue; }
    const declared = (readFileSync(file, 'utf8').match(/^name:\s*(.+)$/m) || [])[1];
    if (declared && declared.trim() !== name) err(`ai/playbook/${name}`, `frontmatter ghi name "${declared.trim()}", khác tên thư mục`);
    if (!index.includes(`(playbook/${name}/SKILL.md)`)) err(`ai/playbook/${name}`, 'chưa có trong mục lục ai/PLAYBOOK.md');
    if (!sources.includes('`' + name + '`')) warn(`ai/playbook/${name}`, 'chưa được ghi trong SOURCES.md');
  }
}

// Claude Code tìm skill qua .claude/skills; đường dẫn này phải trỏ về ai/playbook
const link = join(root, '.claude/skills');
if (!existsSync(join(link, 'SOURCES.md'))) err('.claude/skills', 'phải là liên kết tới ai/playbook (ln -s ../ai/playbook .claude/skills)');
if (!read('CLAUDE.md').includes('@AGENTS.md')) err('CLAUDE.md', 'phải trỏ về AGENTS.md bằng dòng @AGENTS.md');

// ── Kết quả ────────────────────────────────────────────────
console.log(`Đã kiểm ${data.projects.length} dự án, ${en.length} khoá giao diện, ${pages.length} trang HTML.`);
if (warnings.length) console.log(`\nCẢNH BÁO (${warnings.length})\n` + warnings.map(w => '  - ' + w).join('\n'));
if (errors.length) { console.log(`\nLỖI (${errors.length})\n` + errors.map(e => '  - ' + e).join('\n')); process.exit(1); }
console.log('\nKhông có lỗi.');
