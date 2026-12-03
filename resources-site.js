const view = document.querySelector('#resources');
const portfolio = document.querySelector('#portfolio-view');
const list = document.querySelector('#trackproject-resources');
const status = view.querySelector('[role="status"]');
const searchPanel = view.querySelector('.resource-search');
const search = searchPanel.querySelector('input');
const categoryNavigation = view.querySelector('.resource-categories');
const subcategoryNavigation = view.querySelector('.resource-subcategories');
const topics = view.querySelector('.resource-topics');
const nav = document.querySelector('.site-nav');
const resourceTypes = new Map([
  ['video', { label: '视频', icon: '▶', action: '打开视频' }],
  ['image', { label: '图片', icon: '▧', action: '查看图片' }],
  ['link', { label: '链接', icon: '↗', action: '打开链接' }],
  ['other', { label: '其他资源', icon: '◇', action: '打开资源' }],
]);
const anchor = /^#resource-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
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

function renderCard({ resourceId, resourceRevision, resource }, classification, selectedTopics) {
  const card = element('article', undefined, 'resource-card');
  card.id = `resource-${resourceId}`;
  card.dataset.resourceRevision = String(resourceRevision);
  const type = resourceTypes.get(resource.type) ?? resourceTypes.get('other');
  card.dataset.type = resourceTypes.has(resource.type) ? resource.type : 'other';
  card.tabIndex = -1;
  const title = element('h2', resource.title);
  title.id = `${card.id}-title`;
  card.setAttribute('aria-labelledby', title.id);
  const cover = https(resource.coverUrl);
  if (cover) {
    const image = element('img', undefined, 'resource-cover');
    image.alt = '';
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    image.addEventListener('error', () => image.remove(), { once: true });
    image.setAttribute('src', cover);
    card.append(image);
  }
  const body = element('div', undefined, 'resource-body');
  const metadata = element('div', undefined, 'resource-meta');
  const typeLabel = element('span', undefined, 'resource-type');
  const icon = element('span', type.icon, 'resource-icon');
  icon.setAttribute('aria-hidden', 'true');
  typeLabel.append(icon, element('span', type.label));
  metadata.append(typeLabel);
  if (classification.length) metadata.append(element('span', classification.join(' · '), 'resource-category'));
  body.append(metadata, title);
  if (resource.summary) body.append(element('p', resource.summary, 'resource-summary'));
  const labels = [...new Set([...(resource.tags ?? []), ...selectedTopics])];
  if (labels.length) {
    const tags = element('ul', undefined, 'resource-tags');
    tags.append(...labels.map(label => element('li', label)));
    body.append(tags);
  }
  card.append(body);
  const url = https(resource.url);
  if (url) {
    const link = element('a', undefined, 'resource-link');
    link.setAttribute('href', url);
    link.rel = 'noreferrer';
    link.setAttribute('aria-label', `${type.action}：${resource.title}`);
    const arrow = element('span', '↗', 'resource-link-arrow');
    arrow.setAttribute('aria-hidden', 'true');
    link.append(element('span', type.action), arrow);
    card.append(link);
  }
  return card;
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

function matchRank(resource, classification, topics, query, terms) {
  if (!terms.length) return 0;
  const title = normalize(resource.title);
  if (title === query) return 4;
  if (title.startsWith(query) || terms.every(term => title.includes(term))) return 3;
  const labels = [...(resource.tags ?? []), ...topics.flatMap(topicWords)];
  if (includesTerms(labels, terms)) return 2;
  return includesTerms([title, resource.summary, ...classification, ...labels], terms) ? 1 : -1;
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
    const rank = matchRank(resource, classification, tagged, query, terms);
    if (rank >= 0) matches.push({ entry, classification, tagged, rank });
  }
  matches.sort((a, b) => b.rank - a.rank);
  list.replaceChildren(...matches.map(({ entry, classification, tagged }) => renderCard(entry, classification, tagged.map(topic => topic.label))));
  status.textContent = matches.length ? `${matches.length} 条资源` : documentData.resources.length ? '没有符合条件的资源。' : '暂时还没有收录的资源。';
  renderTopics(scoped, terms);
}

async function load() {
  try {
    const response = await fetch('resources.json', { cache: 'no-store', redirect: 'error' });
    if (!response.ok) throw new Error('Resources unavailable');
    const data = await response.json();
    if (data.schemaVersion !== 1 || !['categories', 'topics', 'resources'].every(key => Array.isArray(data[key]))) throw new Error('Invalid resources');
    documentData = data;
    categoryNavigation.replaceChildren(...[{ id: '', label: '全部资源' }, ...data.categories].map(entry => filterButton(entry, categoryId, selectCategory)));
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
