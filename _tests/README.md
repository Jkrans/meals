# Cookbook checks

Edit `recipeData.js` and put the matching WebP file in `img/dishes/`. Keep new recipes at the top of the object to show them first. Copy the structure of Worst Witch Soup, including the original serving count. Use unscaled strings for garnishes and the measurement functions in Cheesy Spaghetti for amounts embedded in steps. Check the base yield, cooking time and temperature against the original recipe.

Run `node --test _tests/*.test.cjs` with Node 22 or newer. The checks need no npm packages.

## Local preview

Use the GitHub Pages Jekyll build, for example `github-pages build` with the github-pages gem installed. Serve the generated folder with `python3 -m http.server 3000 --directory _site`. Use localhost or HTTPS for offline support. Jekyll renders index.html and sw.js together, including the cache revision and image list. Serving the source directory directly skips these steps.

## Release checks

- Open the homepage and wait for “Recipes available offline” at the bottom.
- Visit a recipe, change servings, and check the copied link in a fresh tab.
- Stop the server and reload the link. Check the photo, ingredients, instructions and progress controls.
- After a new build, refresh when prompted. An update with a missing asset should leave the existing offline copy usable.
- For an icon change, test a fresh Home Screen install. Use the production URL for a permanent installation.
