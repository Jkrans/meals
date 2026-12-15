// Keep each recipe's checklist for this tab, including across reloads.
function setupCooking(article) {
  const sections = article.querySelectorAll('[data-section]');
  const reset = article.querySelector('#clear-progress');
  const less = article.querySelector('#less');
  const more = article.querySelector('#more');
  const original = article.querySelector('#original');
  const count = article.querySelector('#serving-count');
  const copy = article.querySelector('#copy-link');
  const copyLabel = copy.querySelector('span');
  const manual = article.querySelector('#manual-copy');
  const urlField = article.querySelector('#share-url');
  let copyTimeout;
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

  article.querySelector('.columns').addEventListener('change', saveChecks);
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

  function clearCopyStatus() {
    clearTimeout(copyTimeout);
    manual.hidden = true;
    copyLabel.textContent = 'Copy link';
  }

  copy.onclick = async () => {
    clearCopyStatus();
    const currentHash = location.hash;
    const {name, servings} = readRecipeHash(currentHash);
    const url = new URL(location.href);
    url.search = '';
    url.hash = recipeHash(name, servings);
    try {
      await navigator.clipboard.writeText(url.href);
      if (currentHash !== location.hash) return;
      copyLabel.textContent = 'Copied!';
      copyTimeout = setTimeout(clearCopyStatus, 2200);
    } catch {
      if (currentHash !== location.hash) return;
      manual.hidden = false;
      urlField.value = url.href;
      urlField.focus();
      urlField.select();
    }
  };
  urlField.onclick = () => urlField.select();

  return function render(name, recipe, servings) {
    key = 'krans:checklist:' + name;
    article.querySelector('h1').textContent = name;
    article.querySelector('strong').textContent = recipe.category;
    article.querySelector('img').src = 'img/dishes/' + recipe.image;
    article.querySelector('#cook-time').textContent = recipe.cookTime;
    article.querySelector('#finish').textContent = recipe.finish || '';

    function showPortions() {
      clearCopyStatus();
      less.disabled = servings <= 1;
      more.disabled = servings >= maxServings;
      count.textContent = servings + (servings === 1 ? ' serving' : ' servings');
      original.disabled = servings === recipe.servings;
      original.textContent = (original.disabled ? 'Estimated yield' : 'Restore original estimate')
        + ' · ' + recipe.servings + ' servings';
      const checked = loadChecks();
      const portions = portionsFor(recipe, servings);
      renderList(article.querySelector('ul'), portions.ingredients, checked);
      renderList(article.querySelector('ol'), portions.instructions, checked);
      updateProgress();
    }

    function changeServings(next) {
      servings = next;
      // Back should return to the list, skipping intermediate serving counts.
      history.replaceState(history.state, '', recipeHash(name, servings));
      showPortions();
    }

    less.onclick = () => changeServings(servings - 1);
    more.onclick = () => changeServings(servings + 1);
    original.onclick = () => changeServings(recipe.servings);
    showPortions();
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
