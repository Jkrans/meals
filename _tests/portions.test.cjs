// Run with node --test _tests/portions.test.cjs. No install or DOM required.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {runInNewContext} = require('node:vm');

const source = ['recipeData.js', 'portions.js']
  .map(file => readFileSync(join(__dirname, '..', file), 'utf8')).join('\n');
const {recipes, portionsFor, recipeHash, readRecipeHash} = runInNewContext(
  source + '\n({recipes, portionsFor, recipeHash, readRecipeHash})', {URLSearchParams}
);

test('the spaghetti example scales packages, sauce layers and water but keeps the cooking time', () => {
  const recipe = recipes['Cheesy Spaghetti'];
  const half = portionsFor(recipe, recipe.servings / 2);
  assert.match(half.ingredients.join('\n'), /½ box \(8 oz of 16 oz\) spaghetti/);
  assert.match(half.ingredients.join('\n'), /1 jar \(24 oz\) spaghetti sauce/);
  assert.match(half.instructions.join('\n'), /remaining sauce \(12 oz\) and ½ cup of water/);
  assert.match(half.instructions.join('\n'), /1½ cups of cheese and cook on LOW for 4–6 hours/);
  const extra = portionsFor(recipe, recipe.servings * 1.5);
  assert.match(extra.ingredients.join('\n'), /1½ boxes \(24 oz total, 16 oz each\)/);
  assert.match(portionsFor(recipe, recipe.servings).ingredients.join('\n'), /1 box \(16 oz\)/);
});

test('ranges, unmeasured items, equivalents and non-quantity numbers', () => {
  function half(name) {
    const recipe = recipes[name];
    return portionsFor(recipe, recipe.servings / 2).ingredients.join('\n');
  }
  assert.match(half('Cheeseburger Macaroni Casserole'), /½–1 cup shredded mozzarella/);
  assert.match(half('BBQ Chicken'), /Salt to taste/);
  assert.match(half('Mac and Cheese'), /⅛ cup butter, cubed \(¼ stick\)/);
  assert.match(half('Cheesy Chicken, Bacon, Tater Tot Bake'), /⅓ cup 2% milk/);
});

test('all recipes support old links, link round trips and positive amounts', () => {
  for (const [name, recipe] of Object.entries(recipes)) {
    assert.equal(readRecipeHash('#' + encodeURIComponent(name)).name, name);
    assert.ok(Number.isInteger(recipe.servings) && recipe.servings > 0);
    for (const count of [1, 4, recipe.servings, 12, 99]) {
      const link = readRecipeHash(recipeHash(name, count));
      assert.equal(link.name, name);
      assert.equal(link.servings, count);
      const {ingredients, instructions} = portionsFor(recipe, count);
      for (const line of [...ingredients, ...instructions]) {
        assert.doesNotMatch(line, /undefined|NaN|Infinity|^0 /);
      }
    }
  }
});

test('malformed URLs fall back to the recipe yield or homepage', () => {
  for (const value of ['-1', '0', '5.2', '100', 'NaN', '']) {
    assert.equal(readRecipeHash('#BBQ%20Chicken?servings=' + value).servings, recipes['BBQ Chicken'].servings);
  }
  for (const hash of ['#missing', '#%', '#constructor']) assert.equal(readRecipeHash(hash).name, undefined);
});

test('every recipe has a unique title, usable photo, schedule and complete checklist', () => {
  // A duplicate title in the data file would silently overwrite the first dish.
  const titles = [...source.matchAll(/^    "(.+)": \{$/gm)];
  assert.equal(titles.length, Object.keys(recipes).length, 'Duplicate or malformed recipe title');
  assert.ok(titles.length > 0);
  const nonempty = value => typeof value === 'string' && value.trim().length > 0;
  const positive = value => Number.isFinite(value) && value > 0;
  for (const [name, recipe] of Object.entries(recipes)) {
    assert.ok(nonempty(name) && nonempty(recipe.category) && nonempty(recipe.cookTime), name);
    assert.match(recipe.image, /^[\w-]+\.webp$/, name);
    const photo = readFileSync(join(__dirname, '..', 'img', 'dishes', recipe.image));
    assert.equal(photo.toString('ascii', 8, 12), 'WEBP', name);
    assert.ok(recipe.ingredients.length && recipe.instructions.length, name);
    for (const item of recipe.ingredients) {
      if (nonempty(item)) continue;
      const label = name + ' ' + JSON.stringify(item);
      assert.ok(nonempty(item.unit), label);
      if (Array.isArray(item.qty)) {
        assert.equal(item.qty.length, 2, label);
        assert.ok(item.qty.every(positive) && item.qty[0] <= item.qty[1], label);
      } else {
        assert.ok(positive(item.qty), label);
      }
      if ('packageOz' in item) assert.ok(positive(item.packageOz) && positive(item.qty), label);
      if ('equivalent' in item) {
        assert.ok(positive(item.equivalent.qty) && nonempty(item.equivalent.unit), label);
      }
    }
    const scaled = portionsFor(recipe, 1);
    assert.ok(scaled.ingredients.every(nonempty) && scaled.instructions.every(nonempty), name);
  }
});
