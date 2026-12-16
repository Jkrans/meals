const maxServings = 99;

const fractions = [
  [1/8, '⅛'], [1/6, '⅙'], [1/5, '⅕'], [1/4, '¼'], [1/3, '⅓'],
  [3/8, '⅜'], [2/5, '⅖'], [1/2, '½'], [3/5, '⅗'], [5/8, '⅝'],
  [2/3, '⅔'], [3/4, '¾'], [4/5, '⅘'], [5/6, '⅚'], [7/8, '⅞']
];

function kitchenNumber(value) {
  const whole = Math.floor(value);
  if (Math.abs(value - Math.round(value)) < 1e-8) return String(Math.round(value));
  for (const [fraction, symbol] of fractions) {
    if (Math.abs(value - whole - fraction) < 1e-8) return (whole || '') + symbol;
  }
  // Keep small spice amounts meaningful even for a single serving.
  return String(Number(value.toFixed(value < 0.1 ? 3 : 2)));
}

function measureAmount(qty, unit, factor) {
  const amounts = (Array.isArray(qty) ? qty : [qty]).map(value => value * factor);
  if (amounts.at(-1) > 1 && !['lb', 'oz', 'tbsp', 'tsp'].includes(unit)) {
    if (unit.endsWith('potato') || unit === 'box') unit += 'es';
    else unit += 's';
  }
  const format = unit === 'oz' ? value => Number(value.toFixed(2)) : kitchenNumber;
  return amounts.map(format).join('–') + ' ' + unit;
}

function ingredientText(ingredient, factor) {
  if (typeof ingredient === 'string') return ingredient;
  const {qty, unit, item, packageOz, equivalent} = ingredient;
  let line = measureAmount(qty, unit, factor);
  if (packageOz) {
    const count = qty * factor;
    const total = measureAmount(packageOz, 'oz', count);
    if (count < 1) line += ' (' + total + ' of ' + packageOz + ' oz)';
    else if (count === 1) line += ' (' + total + ')';
    else line += ' (' + total + ' total, ' + packageOz + ' oz each)';
  }
  if (item) line += (item.startsWith(',') ? '' : ' ') + item;
  if (equivalent) line += ' (' + measureAmount(equivalent.qty, equivalent.unit, factor) + ')';
  return line;
}

function portionsFor(recipe, servings) {
  const factor = servings / recipe.servings;
  const measure = (qty, unit) => measureAmount(qty, unit, factor);
  return {
    ingredients: recipe.ingredients.map(item => ingredientText(item, factor)),
    instructions: recipe.instructions.map(step => typeof step === 'function' ? step(measure) : step)
  };
}

// Keep old #Recipe%20Name bookmarks working. The serving count belongs to
// the recipe fragment so it never carries over to the next recipe.
function recipeHash(name, servings) {
  const encoded = encodeURIComponent(name).replaceAll("'", '%27');
  return '#' + encoded + (servings ? '?servings=' + servings : '');
}

function readRecipeHash(hash) {
  const [encoded, query] = hash.slice(1).split('?');
  let name;
  try {
    name = decodeURIComponent(encoded);
  } catch {
    return {};
  }
  if (!Object.hasOwn(recipes, name)) return {};
  const raw = new URLSearchParams(query).get('servings');
  const servings = /^[1-9]\d*$/.test(raw) && Number(raw) <= maxServings
    ? Number(raw) : recipes[name].servings;
  return {name, servings};
}
