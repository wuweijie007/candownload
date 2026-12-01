const channels = [
  { key: 'github', name: 'GitHub 下载' },
  { key: 'cloud', name: '网盘下载' },
];

const stack = document.querySelector('#projects');
const projectTemplate = document.querySelector('#project-template');

stack.append(...projects.map(renderProject));
syncProjectNavigation(stack);

const screenshotButton = stack.querySelector('[data-screenshot]');
const screenshotDialog = document.querySelector('#screenshot-dialog');
screenshotButton.addEventListener('click', () => screenshotDialog.showModal());

const demo = stack.querySelector('.task-demo');
const tasks = Array.from(demo.querySelectorAll('input[type="checkbox"]'));
const progress = demo.querySelector('progress');
const count = demo.querySelector('output');
demo.addEventListener('change', () => {
  const done = tasks.filter(task => task.checked).length;
  progress.value = done;
  count.textContent = done + ' / ' + tasks.length;
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('entered');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.12 });
  stack.querySelectorAll('.project, .project-highlights:not([hidden])').forEach(target => observer.observe(target));
}

function renderProject(project) {
  const fragment = projectTemplate.content.cloneNode(true);
  const article = fragment.querySelector('.project');
  const heading = article.querySelector('h2');
  const release = article.querySelector('.project-release');
  const icon = article.querySelector('.project-icon');

  article.id = project.id;
  article.setAttribute('aria-labelledby', project.id + '-title');
  heading.id = project.id + '-title';
  heading.textContent = project.title;
  article.querySelector('.project-headline').textContent = project.headline;
  article.querySelector('.project-description').textContent = project.description;

  const highlights = article.querySelector('.project-highlights');
  (project.highlights ?? []).forEach((label, index) => {
    const item = document.createElement('li');
    item.textContent = label;
    item.style.setProperty('--highlight-index', index);
    highlights.append(item);
  });
  highlights.hidden = !highlights.children.length;

  if (project.icon) {
    icon.src = 'assets/' + project.icon;
    icon.hidden = false;
  }

  const stage = document.querySelector('#' + project.id + '-stage');
  article.querySelector('.project-stage').append(stage.content.cloneNode(true));
  release.id = project.id + '-download';
  renderRelease(release, project);
  return article;
}

function syncProjectNavigation(projectStack) {
  const header = document.querySelector('.site-header');
  const rail = document.querySelector('.project-rail');
  const list = rail.querySelector('.rail-links');
  const headerLinks = new Map(Array.from(header.querySelectorAll('.site-nav a'), link => [link.hash, link]));
  const entries = Array.from(projectStack.children, section => {
    const headerLink = headerLinks.get('#' + section.id);
    const railLink = document.createElement('a');
    railLink.href = '#' + section.id;
    railLink.textContent = headerLink?.textContent ?? section.querySelector('h2').textContent;
    list.append(railLink);
    return { section, headerLink, railLink };
  });
  if (!entries.length) return;
  rail.hidden = false;

  let activeIndex = -1;
  let frame = 0;

  function update() {
    frame = 0;
    const readingLine = Math.max(header.getBoundingClientRect().bottom + 16, window.innerHeight * 0.35);
    const atBottom = window.scrollY > 0 && document.documentElement.scrollHeight - window.innerHeight - window.scrollY <= 2;
    let nextIndex = 0;

    if (atBottom) {
      nextIndex = entries.length - 1;
    } else {
      for (let index = 1; index < entries.length; index += 1) {
        if (entries[index].section.getBoundingClientRect().top > readingLine) break;
        nextIndex = index;
      }
    }

    if (activeIndex === nextIndex) return;
    const previous = entries[activeIndex];
    previous?.headerLink?.removeAttribute('aria-current');
    previous?.railLink.removeAttribute('aria-current');

    const current = entries[nextIndex];
    current.headerLink?.setAttribute('aria-current', 'location');
    current.railLink.setAttribute('aria-current', 'location');
    rail.dataset.current = current.section.id;
    rail.style.setProperty('--rail-index', String(nextIndex));
    activeIndex = nextIndex;
  }

  function scheduleUpdate() {
    if (!frame) frame = window.requestAnimationFrame(update);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(scheduleUpdate);
    observer.observe(projectStack);
    observer.observe(header);
  }
  update();
}

function renderRelease(section, project) {
  const { release, platform } = project;
  const facts = section.querySelector('.release-facts');
  const links = section.querySelector('.project-actions');
  const note = section.querySelector('.release-note');
  const checksum = section.querySelector('.release-checksum');

  const entries = [];
  if (platform) entries.push(['平台', platform]);
  if (release) {
    const version = 'v' + release.version;
    entries.push(['版本', release.channel === 'preview' ? version + ' · 预览版' : version]);
    entries.push(['大小', (release.bytes / 1e6).toFixed(1) + ' MB']);
  }
  facts.hidden = entries.length === 0;

  for (const [label, value] of entries) {
    const cell = document.createElement('div');
    const title = document.createElement('dt');
    const content = document.createElement('dd');
    title.textContent = label;
    content.textContent = value;
    cell.append(title, content);
    facts.append(cell);
  }

  if (release?.sha256) {
    checksum.hidden = false;
    checksum.querySelector('code').textContent = release.sha256;
  }

  let hasDownload = false;
  for (const channel of channels) {
    const url = getDownloadUrl(release?.downloads?.[channel.key]);
    if (!url) {
      if (channel.key === 'cloud' && release?.cloudPending) {
        const placeholder = document.createElement('button');
        placeholder.type = 'button';
        placeholder.className = 'button button-secondary';
        placeholder.disabled = true;
        placeholder.textContent = '网盘下载（待提供）';
        links.append(placeholder);
      }
      continue;
    }
    const link = document.createElement('a');
    link.className = 'button ' + (channel.key === 'github' ? 'button-primary' : 'button-secondary');
    link.href = url.href;
    link.textContent = channel.name;
    links.append(link);
    hasDownload = true;
  }

  links.hidden = links.children.length === 0;
  note.textContent = '暂未开放下载。';
  note.hidden = hasDownload;
}

function getDownloadUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && !url.username && !url.password ? url : null;
  } catch {
    return null;
  }
}
