const view = document.querySelector('#resources');
const portfolio = document.querySelector('#portfolio-view');
const list = document.querySelector('#trackproject-resources');
const status = view.querySelector('[role="status"]');
const filters = view.querySelector('.resource-filters');
const search = filters.querySelector('input');
const category = filters.querySelector('select');
const topics = view.querySelector('.resource-topics');
const nav = document.querySelector('.site-nav');
const resourceTypes = { video: '视频', image: '图片', link: '链接', other: '其他' };
const anchor = /^#resource-[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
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
  card.tabIndex = -1;
  const title = element('h2', resource.title);
  title.id = `${card.id}-title`;
  card.setAttribute('aria-labelledby', title.id);
  const cover = https(resource.coverUrl);
  if (cover) {
    const image = element('img', undefined, 'resource-cover');
    image.setAttribute('src', cover);
    image.alt = '';
    image.loading = 'lazy';
    image.referrerPolicy = 'no-referrer';
    card.append(image);
  }
  card.append(element('p', [resourceTypes[resource.type], ...classification].join(' · '), 'resource-meta'), title);
  if (resource.summary) card.append(element('p', resource.summary, 'resource-summary'));
  for (const labels of [resource.tags ?? [], selectedTopics]) {
    if (!labels.length) continue;
    const tags = element('ul', undefined, 'resource-tags');
    tags.append(...labels.map(label => element('li', label)));
    card.append(tags);
  }
  const url = https(resource.url);
  if (url) {
    const link = element('a', '打开资源', 'button button-secondary');
    link.setAttribute('href', url);
    link.rel = 'noreferrer';
    card.append(link);
  }
  return card;
}

function render() {
  const query = search.value.trim().toLocaleLowerCase();
  const cards = [];
  for (const entry of documentData.resources) {
    const resource = entry.resource;
    if (category.value && category.value !== resource.categoryId) continue;
    if (topicId && !resource.topicIds?.includes(topicId)) continue;
    const group = documentData.categories.find(item => item.id === resource.categoryId);
    const subcategory = group?.subcategories.find(item => item.id === resource.subcategoryId);
    const classification = [group?.label, subcategory?.label].filter(Boolean);
    const selectedTopics = (resource.topicIds ?? []).map(id => documentData.topics.find(item => item.id === id)?.label).filter(Boolean);
    const searchable = [resource.title, resource.summary, ...(resource.tags ?? []), ...classification].join(' ').toLocaleLowerCase();
    if (query && !searchable.includes(query)) continue;
    cards.push(renderCard(entry, classification, selectedTopics));
  }
  list.replaceChildren(...cards);
  status.textContent = cards.length ? '' : documentData.resources.length ? '没有符合条件的资源。' : '暂时还没有收录的资源。';
  for (const button of topics.children) button.setAttribute('aria-pressed', String(button.value === topicId));
}

async function load() {
  try {
    const response = await fetch('resources.json', { cache: 'no-store', redirect: 'error' });
    if (!response.ok) throw new Error('Resources unavailable');
    const data = await response.json();
    if (data.schemaVersion !== 1 || !['categories', 'topics', 'resources'].every(key => Array.isArray(data[key]))) throw new Error('Invalid resources');
    documentData = data;
    category.add(new Option('全部分类', ''));
    for (const entry of data.categories) category.add(new Option(entry.label, entry.id));
    for (const entry of [{ id: '', label: '全部主题' }, ...data.topics]) {
      const button = element('button', entry.label, 'button button-secondary');
      button.type = 'button';
      button.value = entry.id;
      button.addEventListener('click', () => { topicId = entry.id; render(); });
      topics.append(button);
    }
    filters.hidden = !data.resources.length;
    topics.hidden = !data.resources.length || !data.topics.length;
    render();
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
  category.value = '';
  topicId = '';
  render();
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
category.addEventListener('change', render);
addEventListener('hashchange', route);
void route();
