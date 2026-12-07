const view = document.querySelector('#resources');
const portfolio = document.querySelector('#portfolio-view');
const list = document.querySelector('#trackproject-resources');
const rows = list.querySelector('tbody');
const status = view.querySelector('[role="status"]');
const searchPanel = view.querySelector('.resource-search');
const search = searchPanel.querySelector('input');
const categoryNavigation = view.querySelector('.resource-categories');
const subcategoryNavigation = view.querySelector('.resource-subcategories');
const topics = view.querySelector('.resource-topics');
const nav = document.querySelector('.site-nav');
const resourceTypes = new Map([
  ['video', { label: '视频', action: '打开视频' }],
  ['image', { label: '图片', action: '查看图片' }],
  ['link', { label: '链接', action: '打开链接' }],
  ['other', { label: '其他', action: '打开资源' }],
]);
const anchor = /^#resource-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const uploadDateFormat = new Intl.DateTimeFormat('en', {
  timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
});
let categoryId = '';
let subcategoryId = '';
let topicId = '';
let loading;
let documentData;

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function https(value) {
  try {
    const parsed = new URL(value);
    if (parsed.protocol === 'https:' && !parsed.username && !parsed.password) return value;
  } catch { /* An invalid link is unavailable. */ }
  return null;
}

function renderNote(summary, compact = false) {
  const note = element('p', summary || '—', 'resource-note');
  if (!summary) return note;

  const previewText = summary.replace(/\s+/g, ' ').trim();
  const characters = Array.from(previewText);
  const isLong = characters.length > 48 || summary.trim().split(/\r\n?|\n/).length > 2;
  if (!compact && !isLong) return note;

  const details = element('details', undefined, 'resource-note-details');
  const toggle = element('summary', undefined, 'resource-note-toggle');
  if (!compact) {
    const preview = characters.length > 48 ? `${characters.slice(0, 48).join('').trimEnd()}…` : previewText;
    toggle.append(element('span', preview, 'resource-note resource-note-preview'));
  }
  toggle.append(
    element('span', compact ? '查看备注' : '展开备注', 'resource-note-expand'),
    element('span', '收起备注', 'resource-note-collapse'),
  );
  details.append(toggle, note);
  return details;
}

function renderUploadDate(uploadedAt) {
  if (uploadedAt === null) return document.createTextNode('—');
  const parts = uploadDateFormat.formatToParts(uploadedAt);
  const label = ['year', 'month', 'day'].map(type => parts.find(part => part.type === type).value).join('-');
  const date = element('time', label);
  date.dateTime = new Date(uploadedAt).toISOString();
  return date;
}

function renderResourceRow({ resourceId, resourceRevision, resource, uploadedAt }, classification, selectedTopics, position) {
  const row = element('tr');
  row.id = `resource-${resourceId}`;
  row.dataset.resourceRevision = String(resourceRevision);
  row.dataset.type = resourceTypes.has(resource.type) ? resource.type : 'other';
  row.tabIndex = -1;
  const type = resourceTypes.get(row.dataset.type);
  const indexCell = element('td', String(position), 'resource-col-index');
  const titleCell = element('th');
  titleCell.scope = 'row';
  const titleGroup = element('div', undefined, 'resource-title-group');
  const title = element('div', undefined, 'resource-title');
  const cover = https(resource.coverUrl);
  if (cover) {
    const image = element('img', undefined, 'resource-cover');
    image.alt = '';
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => image.remove(), { once: true });
    image.setAttribute('src', cover);
    title.append(image);
  }
  title.append(element('span', resource.title));
  const category = classification.join(' / ');
  const compactMeta = element('div', [type.label, category].filter(Boolean).join(' · '), 'resource-compact-meta');
  compactMeta.append(' · 上传日期 ', renderUploadDate(uploadedAt));
  titleGroup.append(title, compactMeta);
  const tagCell = element('td', undefined, 'resource-col-tags');
  const labels = [...new Set([...(resource.tags ?? []), ...selectedTopics])];
  if (labels.length) {
    const tags = element('ul', undefined, 'resource-tags');
    tags.append(...labels.map(label => element('li', label)));
    tagCell.append(tags);
    const compactTags = tags.cloneNode(true);
    compactTags.classList.add('resource-compact-meta');
    titleGroup.append(compactTags);
  }
  const summary = typeof resource.summary === 'string' && resource.summary.trim() ? resource.summary : '';
  const compactNote = renderNote(summary, true);
  compactNote.classList.add('resource-compact-note');
  titleGroup.append(compactNote);
  titleCell.append(titleGroup);
  const typeCell = element('td', undefined, 'resource-col-type');
  typeCell.append(element('span', type.label, 'resource-type'));
  const categoryCell = element('td', category, 'resource-col-category');
  const noteCell = element('td', undefined, 'resource-col-note');
  noteCell.append(renderNote(summary));
  const dateCell = element('td', undefined, 'resource-col-date');
  dateCell.append(renderUploadDate(uploadedAt));
  const actionCell = element('td', undefined, 'resource-col-action');
  const url = https(resource.url);
  if (url) {
    const link = element('a', undefined, 'resource-link');
    link.setAttribute('href', url);
    link.rel = 'noreferrer';
    link.setAttribute('aria-label', `${type.action}：${resource.title}`);
    const arrow = element('span', '↗', 'resource-link-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(element('span', '打开'), arrow);
    actionCell.append(link);
  }
  row.append(indexCell, titleCell, typeCell, categoryCell, tagCell, noteCell, dateCell, actionCell);
  return row;
}

const normalize = value => String(value ?? '').normalize('NFKC').toLocaleLowerCase().replace(/\bpower\s*point\b/g, 'ppt').trim();
const termsOf = query => query ? query.split(/\s+/) : [];
const includesTerms = (fields, terms) => {
  const text = normalize(fields.join(' '));
  if (terms.every(term => text.includes(term))) return true;
  const compact = fields.map(field => normalize(field).replace(/\s+/g, '')).join(' ');
  return terms.every(term => text.includes(term) || compact.includes(term));
};
const topicWords = topic => [topic.label, ...(topic.aliases ?? [])];

function filterButton(entry, activeId, select) {
  const button = element('button', entry.label);
  button.type = 'button';
  button.value = entry.id;
  if (entry.count !== undefined) {
    const count = element('span', String(entry.count), 'resource-category-count');
    count.setAttribute('aria-hidden', 'true');
    button.replaceChildren(element('span', entry.label, 'resource-category-name'), count);
    button.setAttribute('aria-label', `${entry.label}，${entry.count} 条资源`);
  }
  button.setAttribute('aria-pressed', String(entry.id === activeId));
  button.addEventListener('click', () => select(entry.id));
  return button;
}

function selectCategory(id = '', subcategory = '') {
  categoryId = id;
  subcategoryId = subcategory;
  topicId = '';
  for (const button of categoryNavigation.children) button.setAttribute('aria-pressed', String(button.value === id));
  const choices = documentData.categories.find(group => group.id === id)?.subcategories ?? [];
  subcategoryNavigation.hidden = !choices.length;
  subcategoryNavigation.replaceChildren(...(choices.length ? [{ id: '', label: '全部子分类' }, ...choices] : []).map(entry =>
    filterButton(entry, subcategoryId, selected => {
      subcategoryId = selected;
      topicId = '';
      for (const button of subcategoryNavigation.children) button.setAttribute('aria-pressed', String(button.value === selected));
      render();
    })));
  render();
}

function renderTopics(scoped, terms) {
  const visible = new Set(scoped.flatMap(entry => entry.resource.topicIds ?? []));
  const suggestions = documentData.topics.filter(topic => topic.id === topicId || terms.length && visible.has(topic.id) && includesTerms(topicWords(topic), terms));
  topics.hidden = !suggestions.length;
  topics.replaceChildren(...suggestions.map(topic => {
    const active = topic.id === topicId;
    const button = filterButton({ id: topic.id, label: active ? `${topic.label} ×` : topic.label }, topicId, id => {
      topicId = active ? '' : id;
      if (topicId) search.value = '';
      render();
      search.focus({ preventScroll: true });
    });
    if (active) button.setAttribute('aria-label', `取消主题 ${topic.label}`);
    return button;
  }));
}

function matchesSearch(resource, classification, topics, terms) {
  const labels = [...(resource.tags ?? []), ...topics.flatMap(topicWords)];
  return includesTerms([resource.title, resource.summary, ...classification, ...labels], terms);
}

function render() {
  if (!documentData) return;
  const query = normalize(search.value);
  const terms = termsOf(query);
  const scoped = documentData.resources.filter(({ resource }) =>
    (!categoryId || resource.categoryId === categoryId) && (!subcategoryId || resource.subcategoryId === subcategoryId));
  const matches = [];
  for (const entry of scoped) {
    const { resource } = entry;
    if (topicId && !resource.topicIds?.includes(topicId)) continue;
    const group = documentData.categories.find(item => item.id === resource.categoryId);
    const subcategory = group?.subcategories.find(item => item.id === resource.subcategoryId);
    const classification = [group?.label, subcategory?.label].filter(Boolean);
    const tagged = (resource.topicIds ?? []).map(id => documentData.topics.find(topic => topic.id === id)).filter(Boolean);
    if (matchesSearch(resource, classification, tagged, terms)) matches.push({ entry, classification, tagged });
  }
  rows.replaceChildren(...matches.map(({ entry, classification, tagged }, index) =>
    renderResourceRow(entry, classification, tagged.map(topic => topic.label), index + 1)));
  list.hidden = !matches.length;
  status.textContent = matches.length ? `${matches.length} 条资源` : documentData.resources.length ? '没有符合条件的资源。' : '暂时还没有收录的资源。';
  renderTopics(scoped, terms);
}

async function loadUploadDates() {
  const response = await fetch('resource-upload-dates.json', { cache: 'no-store', redirect: 'error' });
  if (!response.ok) throw new Error('Upload dates unavailable');
  const data = await response.json();
  if (data.schemaVersion !== 1 || !data.uploadedAt || typeof data.uploadedAt !== 'object') throw new Error('Invalid upload dates');
  return new Map(Object.entries(data.uploadedAt));
}

async function load() {
  try {
    const [response, uploadDates] = await Promise.all([
      fetch('resources.json', { cache: 'no-store', redirect: 'error' }),
      loadUploadDates().catch(() => new Map()),
    ]);
    if (!response.ok) throw new Error('Resources unavailable');
    const data = await response.json();
    if (data.schemaVersion !== 1 || !['categories', 'topics', 'resources'].every(key => Array.isArray(data[key]))) throw new Error('Invalid resources');
    data.resources = data.resources.map(entry => {
      const value = uploadDates.get(entry.resourceId);
      const timestamp = typeof value === 'string' ? Date.parse(value) : NaN;
      return { ...entry, uploadedAt: Number.isFinite(timestamp) ? timestamp : null };
    }).sort((a, b) => (b.uploadedAt ?? Number.MIN_SAFE_INTEGER) - (a.uploadedAt ?? Number.MIN_SAFE_INTEGER));
    documentData = data;
    const totals = new Map();
    for (const { resource } of data.resources) {
      totals.set(resource.categoryId, (totals.get(resource.categoryId) ?? 0) + 1);
    }
    const hasParentingReplacement = data.categories.some(entry => entry.id === 'category-3929aaed-fc35-42a7-933f-d7b0863cb5fe');
    const categories = data.categories.map(entry => ({ ...entry, count: totals.get(entry.id) ?? 0 }))
      .filter(entry => entry.id !== 'family-education' || entry.count > 0 || !hasParentingReplacement)
      .sort((a, b) => b.count - a.count);
    const all = { id: '', label: '全部资源', count: data.resources.length };
    categoryNavigation.replaceChildren(...[all, ...categories].map(entry => filterButton(entry, categoryId, selectCategory)));
    categoryNavigation.hidden = !data.categories.length;
    searchPanel.hidden = !data.resources.length;
    selectCategory(categoryId, subcategoryId);
  } catch {
    documentData = null;
    status.textContent = '资源暂时无法加载，请稍后刷新。';
  }
}

async function route() {
  const hash = location.hash;
  const deepLink = anchor.test(hash);
  const showResources = deepLink || hash === '#resources';
  view.hidden = !showResources;
  portfolio.hidden = showResources;
  const skip = document.querySelector('.skip-link');
  skip.href = showResources ? '#resources' : '#projects';
  skip.textContent = showResources ? '跳到资源' : '跳到作品';
  for (const link of nav.querySelectorAll('a')) {
    if (link.hash === (showResources ? '#resources' : '#projects')) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  if (!showResources) {
    if (hash === '#projects' || hash === '#top') document.getElementById(hash.slice(1))?.scrollIntoView();
    return;
  }
  if (!deepLink) view.scrollIntoView();
  await (loading ??= load());
  if (location.hash !== hash || !deepLink || !documentData) return;
  search.value = '';
  const entry = documentData.resources.find(item => `#resource-${item.resourceId}` === hash);
  selectCategory(entry?.resource.categoryId, entry?.resource.subcategoryId);
  const target = document.getElementById(hash.slice(1));
  if (target) {
    target.scrollIntoView();
    target.focus({ preventScroll: true });
  } else {
    status.textContent = '没有找到这条资源。';
    view.scrollIntoView();
  }
}

search.addEventListener('input', render);
search.addEventListener('keydown', event => {
  const first = topics.querySelector('button');
  if (event.key !== 'ArrowDown' || !first) return;
  event.preventDefault();
  first.focus();
});
addEventListener('hashchange', route);
void route();
