const select = selector => document.querySelector(selector);
const names = Object.keys(recipes);
const search = select('input[type=search]');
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
  card.href = recipeHash(name);
  card.querySelector('img').src = 'img/dishes/' + recipe.image;
  card.querySelector('strong').textContent = recipe.category;
  card.querySelector('h2').textContent = name;
  card.querySelector('small').textContent =
    recipe.ingredients.length + ' ingredients  ·  ' + recipe.instructions.length + ' steps';
  card.dataset.search = [name, ...recipe.ingredients.map(item => ingredientText(item, 1))]
    .join(' ').toLowerCase();
  card.onclick = () => { lastCard = card; };
  cards.append(card);
}

function filterCards() {
  const terms = search.value.trim().toLowerCase().split(/\s+/);
  let count = 0;
  names.forEach((name, index) => {
    const recipe = recipes[name];
    const text = cards.children[index].dataset.search;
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
  const current = readRecipeHash(location.hash).name;
  const choices = names.filter(name => name !== current);
  location.hash = recipeHash(choices[Math.floor(Math.random() * choices.length)]);
};

const renderRecipe = setupCooking(article);
const stopWakeLock = setupWakeLock();

function route() {
  stopWakeLock();
  const {name, servings} = readRecipeHash(location.hash);
  if (name && article.hidden) scrollPosition = window.scrollY;
  select('#home').hidden = Boolean(name);
  article.hidden = !name;
  document.title = name ? name + ' | ' + siteTitle : siteTitle;
  if (!name) {
    lastCard?.focus({preventScroll: true});
    window.scrollTo(0, scrollPosition);
    return;
  }
  renderRecipe(name, recipes[name], servings);
  select('article h1').focus();
  window.scrollTo(0, 0);
}

history.scrollRestoration = 'manual';
window.onhashchange = route;
filterCards();
route();
