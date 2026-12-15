// Keep each recipe's checklist for this tab, including across reloads.
function setupCooking(article) {
  const sections = article.querySelectorAll('[data-section]');
  const reset = article.querySelector('#clear-progress');
  const saved = new Map();
  let key;

  function loadChecks() {
    if (saved.has(key)) return saved.get(key);
    try {
      return new Set(JSON.parse(sessionStorage.getItem(key)));
    } catch {
      return new Set();
    }
  }

  function updateProgress() {
    for (const button of sections) {
      const section = document.getElementById(button.dataset.section);
      const total = section.querySelectorAll('input').length;
      const done = section.querySelectorAll(':checked').length;
      button.querySelector('span').textContent = done + '/' + total;
      button.style.setProperty('--done', (done / total) * 100 + '%');
    }
    reset.disabled = !article.querySelector(':checked');
  }

  function saveChecks() {
    const done = Array.from(article.querySelectorAll(':checked'), box => box.value);
    saved.set(key, new Set(done));
    try {
      if (done.length) sessionStorage.setItem(key, JSON.stringify(done));
      else sessionStorage.removeItem(key);
    } catch {
      // The in-memory checklist still works when storage is blocked.
    }
    updateProgress();
  }

  for (const button of sections) {
    button.onclick = () => {
      const section = document.getElementById(button.dataset.section);
      section.querySelector('h2').focus({preventScroll: true});
      section.scrollIntoView();
    };
  }

  article.addEventListener('change', saveChecks);
  reset.onclick = () => {
    if (!confirm('Clear all checked ingredients and steps for this recipe?')) return;
    for (const box of article.querySelectorAll(':checked')) box.checked = false;
    saveChecks();
    sections[0].focus({preventScroll: true});
  };

  function renderList(list, lines, checked) {
    list.replaceChildren(...lines.map((line, index) => {
      const item = document.createElement('li');
      const label = document.createElement('label');
      const box = document.createElement('input');
      box.type = 'checkbox';
      box.value = list.parentElement.id + ':' + index;
      box.checked = checked.has(box.value);
      const marker = document.createElement('span');
      marker.className = 'marker';
      if (list.tagName === 'OL') {
        marker.textContent = index + 1;
        box.setAttribute('aria-label', 'Step ' + (index + 1) + '. ' + line);
      }
      const text = document.createElement('span');
      text.textContent = line;
      label.append(box, marker, text);
      item.append(label);
      return item;
    }));
  }

  return function render(name, recipe) {
    key = 'krans:checklist:' + name;
    const checked = loadChecks();
    article.querySelector('h1').textContent = name;
    article.querySelector('strong').textContent = recipe.category;
    article.querySelector('img').src = 'img/dishes/' + recipe.image;
    article.querySelector('#cook-time').textContent = recipe.cookTime;
    article.querySelector('#finish').textContent = recipe.finish || '';
    renderList(article.querySelector('ul'), recipe.ingredients, checked);
    renderList(article.querySelector('ol'), recipe.instructions, checked);
    updateProgress();
  };
}

// A wake lock belongs to the current recipe and only works in a visible tab.
function setupWakeLock() {
  const button = document.getElementById('awake');
  const message = document.getElementById('wake-message');
  if (!navigator.wakeLock) return () => {};
  button.hidden = false;
  let lock;
  let wanted = false;
  let requestId = 0;

  function stop() {
    requestId++;
    wanted = false;
    button.setAttribute('aria-checked', 'false');
    message.textContent = '';
    lock?.release().catch(() => {});
    lock = null;
  }

  async function start() {
    wanted = true;
    const id = ++requestId;
    try {
      const result = await navigator.wakeLock.request('screen');
      if (id !== requestId) {
        await result.release();
        return;
      }
      lock = result;
      button.setAttribute('aria-checked', 'true');
      lock.addEventListener('release', () => {
        if (id !== requestId) return;
        lock = null;
        button.setAttribute('aria-checked', 'false');
        if (!document.hidden) {
          stop();
          message.textContent = 'Your device turned off Keep screen awake.';
        }
      });
    } catch {
      if (id !== requestId) return;
      stop();
      message.textContent = 'Your browser couldn’t keep the screen awake. Check your power settings.';
    }
  }

  button.onclick = () => {
    message.textContent = '';
    if (wanted) stop();
    else start();
  };
  document.addEventListener('visibilitychange', () => {
    if (wanted && !document.hidden && !lock) start();
  });
  window.addEventListener('pagehide', stop);
  return stop;
}
