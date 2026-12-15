const select = selector => document.querySelector(selector);
const names = Object.keys(recipes);
const search = select('input');
const cards = select('#cards');
const article = select('article');
const siteTitle = document.title;
let category = 'All';
let lastCard;
let scrollPosition = 0;

for (const label of new Set(['All', ...names.map(name => recipes[name].category)])) {
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = () => {
    category = label;
    filterCards();
  };
  select('#filters').append(button);
}

for (const name of names) {
  const recipe = recipes[name];
  const card = select('template').content.firstElementChild.cloneNode(true);
  card.href = '#' + encodeURIComponent(name);
  card.querySelector('img').src = 'img/dishes/' + recipe.image;
  card.querySelector('strong').textContent = recipe.category;
  card.querySelector('h2').textContent = name;
  card.querySelector('small').textContent =
    recipe.ingredients.length + ' ingredients  ·  ' + recipe.instructions.length + ' steps';
  card.onclick = () => { lastCard = card; };
  cards.append(card);
}

function filterCards() {
  const terms = search.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  names.forEach((name, index) => {
    const recipe = recipes[name];
    const text = [name, ...recipe.ingredients].join(' ').toLowerCase();
    const match = (category === 'All' || category === recipe.category)
      && terms.every(term => text.includes(term));
    cards.children[index].hidden = !match;
    if (match) count++;
  });
  for (const button of select('#filters').children) {
    button.setAttribute('aria-pressed', button.textContent === category);
  }
  select('#count').textContent = count + (count === 1 ? ' recipe' : ' recipes');
  select('#reset').hidden = count > 0;
}

search.oninput = filterCards;
select('#reset').onclick = () => {
  search.value = '';
  category = 'All';
  filterCards();
  search.focus();
};

select('#random').onclick = () => {
  const choices = names.filter(name => encodeURIComponent(name) !== location.hash.slice(1));
  location.hash = encodeURIComponent(choices[Math.floor(Math.random() * choices.length)]);
};

function fillList(selector, lines) {
  select(selector).replaceChildren(...lines.map(line => {
    const item = document.createElement('li');
    item.textContent = line;
    return item;
  }));
}

function route() {
  const name = names.find(key => encodeURIComponent(key) === location.hash.slice(1));
  if (name && article.hidden) scrollPosition = window.scrollY;
  select('#home').hidden = Boolean(name);
  article.hidden = !name;
  document.title = name ? name + ' | ' + siteTitle : siteTitle;
  if (!name) {
    lastCard?.focus({preventScroll: true});
    window.scrollTo(0, scrollPosition);
    return;
  }
  select('article h1').textContent = name;
  fillList('ul', recipes[name].ingredients);
  fillList('ol', recipes[name].instructions);
  select('article h1').focus();
  window.scrollTo(0, 0);
}

history.scrollRestoration = 'manual';
window.onhashchange = route;
filterCards();
route();
