
// Servings are estimated original yields. Amounts are per original recipe.
// Use [min, max] for ranges, packageOz for the weight of ONE package,
// and plain strings for unmeasured items. Step functions receive a scaled measure.
let recipes = {
    "Worst Witch Soup": {
        category: "Soup",
        image: "worst-witch-soup.webp",
        cookTime: "3 hr on high",
        servings: 8,
        ingredients: [
            { qty: 2, unit: "tbsp", item: "olive oil" },
            { qty: 2, unit: "tsp", item: "salt" },
            { qty: 1, unit: "tsp", item: "dried oregano" },
            { qty: 1, unit: "tsp", item: "ground black pepper" },
            { qty: 1, unit: "lemon", item: ", zest only" },
            { qty: 2, unit: "tsp", item: "minced garlic" },
            { qty: 2, unit: "lb", item: "Simple Truth™ Natural Boneless & Skinless Chicken Breast" },
            { qty: 4, unit: "cup", item: "chicken broth" },
            { qty: 1, unit: "red bell pepper", item: ", diced" },
            { qty: 2, unit: "medium zucchini", item: ", diced" },
            { qty: 1, unit: "can", item: "artichoke hearts, drained and roughly chopped", packageOz: 14 },
            { qty: 2, unit: "can", item: "garbanzo beans, drained and rinsed", packageOz: 15 },
            { qty: 8, unit: "oz", item: "cream cheese, cut into pieces" },
            { qty: 6, unit: "oz", item: "feta cheese crumbles" },
            { qty: 2, unit: "tbsp", item: "fresh dill, chopped" },
            { qty: 2, unit: "tbsp", item: "fresh mint, chopped" },
            "Pita chips, if desired"
        ],
        instructions: [
            "In a small bowl, combine olive oil, salt, oregano, pepper, lemon zest and garlic.",
            "Season chicken with the oil mixture and place in a 6-quart or larger slow cooker. Add broth, vegetables and beans.",
            "Cover and cook on high for 3 hours until the chicken reaches an internal temperature of 165°F.",
            "Remove the chicken, shred it and return it to the slow cooker. Add the cream cheese pieces. Stir to combine and adjust seasoning to taste.",
            "Serve the soup topped with feta crumbles and fresh herbs. Use pita chips for dipping, if desired.",
            "Refrigerate leftovers."
        ]
    },
    "Hot Potato Soup": {
        category: "Soup",
        image: "hot-potato-soup.webp",
        cookTime: "8+ hr on low",
        finish: "Then 30 min with the cream cheese",
        servings: 6,
        ingredients: [
            { qty: 1, unit: "bag", item: "frozen hash-brown potatoes (I used cubed)", packageOz: 30 },
            { qty: 2, unit: "can", item: "chicken broth", packageOz: 14 },
            { qty: 1, unit: "can", item: "cream of chicken soup", packageOz: 10.75 },
            { qty: 1/4, unit: "tsp", item: "ground black pepper (more to taste)" },
            { qty: 1, unit: "package", item: "cream cheese, softened", packageOz: 8 },
            "Optional toppings: cheese, bacon, sliced green onions"
        ],
        instructions: [
            "In a slow cooker, combine potatoes, chicken broth, soup, and pepper.",
            "Cover and cook on low for 8+ hours. If your potatoes are still in big chunks you need to cook it longer. They will start falling apart when it's ready",
            "Add the cream cheese and cook 30 minutes or until cream cheese is melted, stirring occasionally, until combined",
            "Top with cheese, bacon, or sliced green onions if desired",
            "The soup is thick and creamy. Feel free to add more broth or some milk to thin it to your desired consistency."
        ]
    },
    "Christar's Tortellini and Sausage": {
        category: "Pasta",
        image: "christars-tortellini-and-sausage.webp",
        cookTime: "3 hr on low",
        finish: "Then 1 hr with the tortellini",
        servings: 6,
        ingredients: [
            { qty: 20, unit: "oz", item: "tortellini" },
            { qty: 1, unit: "lb", item: "Italian ground sausage" },
            { qty: 1, unit: "package", item: "cream cheese, cubed", packageOz: 8 },
            { qty: 2, unit: "can", item: "Italian-style diced tomatoes, undrained" },
            { qty: 1, unit: "bag", item: "fresh spinach", packageOz: 10 }
        ],
        instructions: [
            "Dump everything except the tortellini in the crockpot",
            "Cook on low for 3 hours",
            "Add tortellini",
            "Cook 1 more hour",
            "Serve"
        ]
    },
    "Taco Pasta": {
        category: "Pasta",
        image: "taco-pasta.webp",
        cookTime: "5–6 hr on low or 2–3 hr on high",
        finish: "Then 10–20 min on high",
        servings: 6,
        ingredients: [
            { qty: 1, unit: "lb", item: "lean ground beef" },
            "Salt and pepper",
            { qty: 1, unit: "bell pepper", item: ", chopped" },
            { qty: 1, unit: "can", item: "crushed tomatoes", packageOz: 15 },
            { qty: 1, unit: "cup", item: "jarred salsa (I used mild)" },
            { qty: 1, unit: "can", item: "corn, drained", packageOz: 15 },
            { qty: 3, unit: "tbsp", item: "taco seasoning" },
            { qty: 2.5, unit: "cup", item: "water or low-sodium chicken broth (top up broth with water as needed)" },
            { qty: 12, unit: "oz", item: "shell pasta, whole grain or white" },
            { qty: 1, unit: "cup", item: "shredded cheddar cheese" }
        ],
        instructions: [
            "Heat a large skillet over medium-high heat. Add the beef and season with salt and pepper. Cook the meat, stirring often, until browned. Transfer beef to slow cooker.",
            "Add the bell pepper, crushed tomatoes, salsa, corn, taco seasoning, and broth or water. Stir.",
            "Cook on low for 5-6 hours or high for 2-3 hours.",
            "Stir in the pasta. Cook on high for 10-20 minutes. Pasta cook time will vary by slow cooker, begin checking for doneness at 10 minutes.",
            "Stir in the cheddar cheese and serve",
        ]
    },
    "Mac and Cheese": {
        category: "Pasta",
        image: "mac-and-cheese.webp",
        cookTime: "2–3 hr on low",
        servings: 8,
        ingredients: [
            { qty: 2.5, unit: "cup", item: "milk" },
            { qty: 12, unit: "oz", item: "evaporated milk" },
            { qty: 1, unit: "tsp", item: "kosher salt" },
            { qty: 1/2, unit: "tsp", item: "pepper" },
            { qty: 1, unit: "lb", item: "elbow macaroni" },
            { qty: 1/4, unit: "cup", item: "butter, cubed", equivalent: { qty: 0.5, unit: "stick" } },
            { qty: 12, unit: "oz", item: "sharp cheddar cheese" },
            { qty: 4, unit: "oz", item: "Velveeta cheese, cubed" }
        ],
        instructions: [
            "Whisk together milk, evaporated milk, salt and pepper.",
            "Pour UNCOOKED macaroni into a slow cooker.",
            "Top with butter and cheeses.",
            "Pour milk into slow cooker and combine with other Ingredients:.",
            "Cover slow cooker and cook on low for 2-3 hours, stirring every hour.",
        ]
    },
    "Cheeseburger Macaroni Casserole": {
        category: "Pasta",
        image: "cheeseburger-macaroni-casserole.webp",
        cookTime: "4–6 hr on low",
        servings: 8,
        ingredients: [
            { qty: 1, unit: "lb", item: "macaroni, uncooked (I like to cook it for a couple of minutes first)" },
            { qty: 3, unit: "cup", item: "milk" },
            { qty: 1/2, unit: "stick", item: "butter, melted" },
            { qty: 1, unit: "package", item: "cream cheese, softened and cut into small chunks" },
            { qty: [2, 4], unit: "cup", item: "shredded cheddar" },
            { qty: 1, unit: "lb", item: "precooked ground beef" },
            { qty: [1, 2], unit: "cup", item: "shredded mozzarella (optional)" },
            { qty: 3, unit: "rib", item: "celery, diced (optional)" },
            { qty: 1, unit: "bell pepper", item: ", diced (optional)" },
            { qty: 1, unit: "tbsp", item: "red wine vinegar (optional, but adds a nice punch)" },
            { qty: [2, 3], unit: "tsp", item: "smoked paprika (less for a milder flavor)" },
            { qty: [2, 3], unit: "tsp", item: "garlic powder (less for a milder flavor)" },
            "Salt and pepper to taste"
        ],
        instructions: [
            "Mix the milk, butter and red wine vinegar. Add the paprika, garlic powder and salt and pepper. Stir well and set aside.",
            "Butter the crock pot insert really well.",
            "Add the pasta, ground beef, diced cream cheese pieces, half the mozzarella (if you're using it), celery and bell pepper to the slow cooker. Toss to combine.",
            "Pour the milk sauce over the top. Top with remaining shredded mozzarella cheese.",
            "Cover and cook on low for 4 to 6 hours.",
            "Serve it up with a side salad and some dinner rolls.",
        ]
    },
    "Baked Ziti": {
        category: "Pasta",
        image: "baked-ziti.webp",
        cookTime: "2–3 hr on high",
        servings: 8,
        ingredients: [
            { qty: 2, unit: "jar", item: "pasta sauce", packageOz: 25 },
            { qty: 15, unit: "oz", item: "tomato sauce" },
            { qty: 1, unit: "lb", item: "uncooked penne pasta" },
            { qty: 15, unit: "oz", item: "ricotta cheese" },
            { qty: 2, unit: "egg" },
            { qty: 1/3, unit: "cup", item: "freshly chopped basil" },
            { qty: 2, unit: "cup", item: "freshly grated Parmesan cheese" },
            { qty: 1, unit: "cup", item: "grated Asiago cheese (or shredded mozzarella)" }
        ],
        instructions: [
            "Combine ricotta, eggs, and basil in a bowl and stir well",
            "In a large bowl, combine both pasta sauces and tomato sauce together.",
            measure => `Grate ${measure(2, "cup")} of Parmesan cheese and set aside.`,
            "Grease the inside of a 6 qt slow cooker (I used vegan butter spread but you can use whatever you have)",
            "Add one third of the sauce mixture to the bottom of the slow cooker.",
            "Add ⅓ of the uncooked penne.",
            "Dot on half of the ricotta mixture and spread out evenly.",
            measure => `Add half of the Parmesan cheese (${measure(1, "cup")}).`,
            "Add another third of the sauce mixture.",
            "Add an additional ⅓ of the uncooked penne.",
            "Dot on the remaining ricotta and spread out.",
            measure => `Sprinkle on the remaining Parmesan cheese (${measure(1, "cup")}).`,
            "Add the last ⅓ of the uncooked penne.",
            "Top with the remaining sauce mixture.",
            "Cover and cook on high for 2-3 hours, or until pasta is al dente (we cooked ours for around 2½ hours)",
            "During the last few minutes, add asiago cheese (or sub mozzarella) to the top and allow to melt",
            "Serve alone or topped with red pepper flakes and served with garlic bread",
            "Enjoy"

        ]
    },
    "Cheesy Spaghetti": {
        category: "Pasta",
        image: "cheesy-spaghetti.webp",
        cookTime: "4–6 hr on low",
        servings: 8,
        ingredients: [
            { qty: 2, unit: "lb", item: "ground beef" },
            { qty: 1, unit: "tsp", item: "garlic, minced" },
            { qty: 1, unit: "package", item: "cream cheese, softened", packageOz: 8 },
            { qty: 1/2, unit: "cup", item: "sour cream" },
            { qty: 2, unit: "tsp", item: "parsley" },
            { qty: 1, unit: "can", item: "chicken broth", packageOz: 14 },
            { qty: 2, unit: "jar", item: "spaghetti sauce", packageOz: 24 },
            { qty: 1, unit: "cup", item: "water" },
            { qty: 1, unit: "box", item: "spaghetti noodles", packageOz: 16 },
            { qty: 3, unit: "cup", item: "shredded cheese (I use mozzarella and cheddar)" }
        ],
        instructions: [
            measure => `Pour a quarter of the spaghetti sauce (${measure(12, "oz")}) into the bottom of the crockpot.`,
            "Brown ground beef with minced garlic",
            "In a medium-sized bowl mix together softened cream cheese, sour cream, parsley and chicken broth ",
            "Break the spaghetti noodles in half and layer half of the noodles over the sauce.",
            measure => `Pour another quarter of the spaghetti sauce (${measure(12, "oz")}) over the noodles.`,
            "Next layer half of the ground beef mixture on top",
            "layer the entire cream cheese mixture on top of the beef.",
            "layer the other half of the noodles on top of the cream cheese mixture",
            measure => `Add the remaining sauce (${measure(24, "oz")}) and ${measure(1, "cup")} of water.`,
            "Add the rest of the ground beef mixture on top",
            measure => `Top with ${measure(3, "cup")} of cheese and cook on LOW for 4–6 hours.`,
            "*Make sure to stir the noodles several times during cooking to make sure all the noodles are covered and cook evenly.",
        ]
    },
    "Chicken Enchilada Casserole": {
        category: "Chicken",
        image: "chicken-enchilada-casserole.webp",
        cookTime: "8 hr on low or 4 hr on high",
        finish: "Then 40–60 min on low",
        servings: 6,
        ingredients: [
            { qty: 1.5, unit: "lb", item: "boneless skinless raw chicken breasts" },
            { qty: 1, unit: "can", item: "red enchilada sauce (I use El Pato)", packageOz: 28 },
            "Add these items at the end:",
            { qty: 10, unit: "corn tortilla", equivalent: { qty: 11.7, unit: "oz" } },
            { qty: 3, unit: "cup", item: "grated cheddar cheese, divided" },
            { qty: 1, unit: "can", item: "black olives, divided", packageOz: 3.8 }
        ],
        instructions: [
            "Put the chicken breasts and the enchilada sauce in your slow cooker.",
            "Cook on HIGH for 4 hours or LOW for 8 hours.",
            "Shred the chicken with 2 forks right in the slow cooker.",
            "Cut the tortillas in to strips, add to chicken and sauce. Stir.",
            measure => `Add ${measure(1, "cup")} of cheese and half the olives to the sauce and chicken mixture. Stir again.`,
            "Flatten the mixture.",
            "Add the rest of the cheese and the olives on top.",
            "Cook on low for about 40 – 60 minutes longer.",
            "Top with sour cream (optional)",
        ]
    },
    "Cheesy Chicken, Bacon, Tater Tot Bake": {
        category: "Chicken",
        image: "cheesy-chicken-bacon-tater-tot-bake.webp",
        cookTime: "3 hr on high",
        servings: 6,
        ingredients: [
            { qty: 1, unit: "bag", item: "frozen tater tots", packageOz: 32 },
            { qty: 6, unit: "slice", item: "thick-cut bacon" },
            { qty: 3, unit: "large boneless skinless chicken breast", item: ", cut into 1-inch cubes" },
            { qty: 3/4, unit: "tsp", item: "salt" },
            { qty: 1/2, unit: "tsp", item: "pepper" },
            { qty: 1, unit: "tsp", item: "garlic powder" },
            { qty: 1, unit: "tsp", item: "onion powder" },
            { qty: 2, unit: "cup", item: "shredded cheddar or Colby Jack cheese blend", equivalent: { qty: 8, unit: "oz" } },
            { qty: 2/3, unit: "cup", item: "2% milk (whole milk works too)" }
        ],
        instructions: [
            "Cook bacon in a large skillet over medium heat until crispy. Remove to a paper towel lined plate to drain. Once bacon cools, crumble it into small pieces, and set it aside.",
            "Coat the inside of your crock pot with non-stick cooking spray.",
            "Dump half the frozen tater tots into the crock pot, and spread into an even layer. Top tots with 1/3 of the cheese and 1/2 the crumbled bacon.",
            "Place uncooked chicken on top of the tater tot layer. Sprinkle chicken with salt, pepper, garlic powder, and onion powder. Top chicken with 1/3 of the cheese.",
            "Spread remaining tater tots over the chicken layer. Top with remaining bacon and cheese. Pour milk over the top of the dish.",
            "Cover your crock pot and cook on HIGH on 3 hours, or until chicken is no longer pink in the center. Serve warm."
        ]
    },
    "Queso Chicken Tacos": {
        category: "Chicken",
        image: "queso-chicken-tacos.webp",
        cookTime: "6–8 hr on low or 4–6 hr on high",
        finish: "Then 20 min on low",
        servings: 8,
        ingredients: [
            { qty: 2, unit: "lb", item: "boneless skinless chicken breasts" },
            { qty: 1, unit: "packet", item: "taco seasoning (or use homemade)", packageOz: 1 },
            { qty: 1, unit: "can", item: "Rotel with lime juice and cilantro (or use Original Rotel or homemade)", packageOz: 10 },
            { qty: 1, unit: "can", item: "mild diced green chiles", packageOz: 4 },
            { qty: 1/2, unit: "cup", item: "chicken broth" },
            { qty: 3/4, unit: "cup", item: "salsa con queso, store-bought or homemade" },
            "Taco shells, hard or soft",
            "Favorite toppings – lettuce, tomato, cheddar cheese, onions, jalapeños, sour cream, guacamole, fresh lime, cilantro, hot sauce, queso"
        ],
        instructions: [
            "Lightly spray slow-cooker with non-stick cooking spray.",
            "Place chicken in single layer and sprinkle chicken evenly with taco seasoning. In a medium size bowl add Rotel, green chiles and chicken broth and mix well. Pour evenly over chicken.",
            "Cook on low for *6 to 8 hours, or on high for *4 to 6 hours. Cooking times may vary depending on your slow cooker, adjust accordingly.",
            "When ready, drain excess liquids leaving just a smidgen behind (I use a soup ladle), then shred chicken using two forks.",
            "Last, spoon queso on top and gently mix with chicken, coating chicken evenly. Cover and cook on low for 20 minutes or until heated through.",
            "Serve with tortillas (hard or soft shell) and your favorite taco toppings. Enjoy!"
        ]
    },
    "Cheesy Chicken Penne": {
        category: "Chicken",
        image: "cheesy-chicken-penne.webp",
        cookTime: "6 hr on low",
        finish: "Then 20 min on low with the pasta",
        servings: 6,
        ingredients: [
            { qty: 1.5, unit: "lb", item: "boneless skinless chicken breasts" },
            { qty: 2, unit: "can", item: "cream of chicken soup (don't add water)", packageOz: 10.5 },
            { qty: 1/2, unit: "cup", item: "chicken broth" },
            { qty: 1/4, unit: "tsp", item: "pepper" },
            { qty: 1/2, unit: "tsp", item: "dried leaf tarragon (or substitute oregano or thyme)" },
            { qty: 1.5, unit: "cup", item: "sliced mushrooms" },
            { qty: 1, unit: "small sweet yellow onion", item: ", diced" },
            "Add at the end:",
            { qty: 1, unit: "cup", item: "sour cream" },
            { qty: 2, unit: "cup", item: "shredded cheddar cheese, divided" },
            { qty: 1, unit: "lb", item: "penne pasta, cooked according to package directions on the stove-top" }
        ],
        instructions: [
            "Add the cream of chicken soup and chicken broth to the slow cooker, stir until smooth.",
            "Add the tarragon, pepper, mushrooms and onions, stir.",
            "Add the chicken breasts.",
            "Cover the slow cooker and cook on LOW for 6 hours without opening the lid during the cooking time.",
            "After the cooking time is up, start cooking the pasta according to the package directions to Al dente on the stove-top, do not over cook!",
            "Shred the chicken with 2 forks.",
            "Add sour cream and half of the cheese, stir.",
            "Add the cooked and drained pasta and stir again.",
            "Sprinkle over remaining cheese. Cover the slow cooker and cook for an additional 20 minutes on low.",
            "Serve and enjoy!"
        ]
    },
    "Chicken Burrito Bowl": {
        category: "Chicken",
        image: "chicken-burrito-bowl.webp",
        cookTime: "About 4 hr on low",
        finish: "Then 30–45 min on high for the rice",
        servings: 6,
        ingredients: [
            { qty: 1, unit: "lb", item: "boneless skinless chicken breasts", equivalent: { qty: 2, unit: "large breast" } },
            { qty: 2, unit: "tbsp", item: "olive oil" },
            { qty: 3, unit: "tsp", item: "onion powder" },
            { qty: 2, unit: "tsp", item: "garlic powder" },
            { qty: 3, unit: "tsp", item: "chili powder" },
            { qty: 2, unit: "tsp", item: "cumin" },
            { qty: 1, unit: "tsp", item: "kosher salt, plus freshly ground pepper to taste" },
            { qty: 3, unit: "cup", item: "low-sodium chicken broth" },
            { qty: 1, unit: "can", item: "diced tomatoes, drained", packageOz: 15 },
            { qty: 1, unit: "can", item: "black beans, drained and rinsed", packageOz: 14 },
            { qty: 2.75, unit: "cup", item: "instant whole grain brown rice" },
            { qty: 1.5, unit: "cup", item: "shredded Colby Jack cheese" }
        ],
        instructions: [
            "Place chicken breasts in slow cooker.",
            "Pour chicken broth over chicken breasts and stir in canned tomatoes, olive oil, onion powder, garlic powder, chili powder, cumin, salt and pepper.",
            "Cook on low for about 4 hours, until chicken reaches 165 degrees.",
            "Remove chicken breasts from slow cooker.",
            "Turn slow cooker to high and stir in instant rice and black beans.",
            "Let cook 30-45 minutes on high, or until rice is tender.",
            "Add chicken back in, top with cheese and let cook a few minutes longer until cheese is melted.",
            "Serve with fresh diced tomatoes, sour cream, green onions, avocados or guacamole."
        ]
    },
    "BBQ Chicken": {
        category: "Chicken",
        image: "bbq-chicken.webp",
        cookTime: "3–4 hr on high",
        finish: "Allow 10–15 min more if shredding",
        servings: 6,
        ingredients: [
            { qty: 2, unit: "lb", item: "boneless, skinless chicken breasts" },
            { qty: 1, unit: "cup", item: "BBQ sauce" },
            { qty: 1/4, unit: "cup", item: "Zesty Italian dressing" },
            { qty: 1/4, unit: "cup", item: "brown sugar" },
            { qty: 1, unit: "tbsp", item: "Worcestershire sauce" },
            "Salt to taste"
        ],
        instructions: [
            "Season chicken breast lightly (a small pinch per breast)  with some sea salt and place in your crockpot.",
            "In a mixing bowl combine BBQ sauce, Italian dressing, brown sugar and Worcestershire sauce. Stir until well combined.",
            "Pour over chicken, cover and cook on HIGH for 3-4 hours.",
            "Once time is up, you can serve the breast whole, or shred with 2 forks. If shredding, recover and let cook in sauce for about 10-15 more minutes to soak up all that delish flavor.",
            "Serve on buns, over rice, in wraps, on a salad or eat a plateful as is!  Our favorite way is on fresh rolls, topped with coleslaw."
        ]
    },
    "Chicken Alfredo Tortellini": {
        category: "Chicken",
        image: "chicken-alfredo-tortellini.webp",
        cookTime: "6 hr on low or 4 hr on high",
        finish: "Add the sauce and tortellini 1 hr before serving",
        servings: 4,
        ingredients: [
            { qty: 2, unit: "medium-large chicken breast" },
            { qty: [3, 4], unit: "cup", item: "refrigerated cheese tortellini" },
            { qty: 2, unit: "jar", item: "Alfredo sauce" }
        ],
        instructions: [
            "Place the thawed chicken breasts into your slow cooker.",
            "Cover and cook on LOW for 6 hours or HIGH for 4 hours.",
            "Shred the chicken once cooked.",
            measure => `About an hour before serving, add ${measure(2, "jar")} of Alfredo sauce (approximately ${measure([3, 4], "cup")}) and the tortellini.`
        ]
    },
    "Zesty Italian Chicken": {
        category: "Chicken",
        image: "zesty-italian-chicken.webp",
        cookTime: "6–8 hr on low",
        servings: 4,
        ingredients: [
            { qty: 4, unit: "boneless chicken breast" },
            { qty: 10.5, unit: "oz", item: "cream of chicken soup" },
            { qty: 0.6, unit: "oz", item: "Good Seasons Zesty Italian salad dressing mix" },
            { qty: 1, unit: "cup", item: "milk" },
            { qty: 8, unit: "oz", item: "cream cheese" },
            { qty: 1, unit: "tsp", item: "Lawry's Seasoning Salt (optional)" }
        ],
        instructions: [
            "Place chicken in crock pot.",
            "Sprinkle Zesty Italian dressing mix over chicken.",
            "Blend soup, milk, cream cheese and seasoning salt (optional) and add to the slow cooker.",
            "Cook on low for 6 to 8 hours.",
            "Serve over rice or noodles (we love both but prefer noodles)."
        ]
    },
    "Creamy Ranch Chicken and Potatoes": {
        category: "Chicken",
        image: "creamy-ranch-chicken-and-potatoes.webp",
        cookTime: "7–8 hr on low or 4–5 hr on high",
        servings: 4,
        ingredients: [
            { qty: 4, unit: "boneless, skinless chicken breast" },
            { qty: 6, unit: "medium Russet or Yukon Gold potato", item: ", unpeeled and cut into chunks" },
            { qty: 2.5, unit: "cup", item: "baby carrots" },
            { qty: 1, unit: "can", item: "condensed cream of chicken soup", packageOz: 23 },
            { qty: 1, unit: "packet", item: "dry ranch dressing mix", packageOz: 1 },
            { qty: 1/2, unit: "cup", item: "whole milk" },
            { qty: 2, unit: "tbsp", item: "butter" },
            "Fresh thyme, for garnish"
        ],
        instructions: [
            "Spray a 6-7 quart crock pot/slow cooker with non-stick spray OR use a plastic liner.",
            "Place cut potatoes and baby carrots in the bottom of crockpot. Layer chicken breasts on top of the vegetables.",
            "In a medium bowl, whisk together cream of chicken soup, dry ranch dressing mix and milk. Pour this mixture evenly over the chicken. Place butter on top.",
            "Cover crock pot and cook on HIGH heat for about 4-5 hours OR on LOW heat for 7-8. All crock pots cook at different rates so be sure the chicken is cooked through.",
            "You can shred the chicken into smaller pieces if you wish.",
            "Top with some fresh thyme (optional)."
        ]
    },
    "Pesto Mozzarella Chicken Pasta": {
        category: "Chicken",
        image: "pesto-mozzarella-chicken-pasta.webp",
        cookTime: "5–6 hr on low",
        finish: "Then about 15 min to melt the cheese",
        servings: 6,
        ingredients: [
            { qty: 1.5, unit: "lb", item: "chicken breasts" },
            { qty: 1/2, unit: "tsp", item: "salt" },
            { qty: 1/4, unit: "tsp", item: "pepper" },
            { qty: 1, unit: "cup", item: "jarred pesto (I used Mezzetta)" },
            { qty: 1/4, unit: "cup", item: "salted butter" },
            { qty: 1/2, unit: "lemon" },
            "Add at the end:",
            { qty: 1, unit: "lb", item: "rotini, cooked and drained" },
            { qty: 1/2, unit: "cup", item: "Parmesan" },
            { qty: 2, unit: "cup", item: "shredded mozzarella" },
            { qty: 1/4, unit: "tsp", item: "dried basil to garnish" }
        ],
        instructions: [
            "Add the chicken to the slow cooker. Sprinkle with the salt and pepper. Spread over the pesto, squeeze the lemon juice over the chicken. Cut the butter into slices and lay over the chicken.",
            "Cover and cook on low for 5-6 hours without opening the lid during the cooking time.",
            "Near the end of the cooking time, cook the pasta according to the package directions and drain well.",
            "Shred the chicken with 2 forks. Add the cooked pasta and the parmesan cheese, stir everything until the pasta is coated with the buttery pesto sauce and the chicken is evenly dispersed throughout the pasta.",
            "Add the mozzarella cheese over the pasta. Cover for about 15 more minutes or until the cheese has melted."
        ]
    },
    "Chicken Bacon Ranch": {
        category: "Chicken",
        image: "chicken-bacon-ranch.webp",
        cookTime: "7–8 hr on low or 3–4 hr on high",
        servings: 8,
        ingredients: [
            { qty: 3, unit: "boneless skinless chicken breast" },
            { qty: 2, unit: "box", item: "cream cheese", packageOz: 8 },
            { qty: 1, unit: "packet", item: "ranch seasoning" },
            { qty: 1, unit: "cup", item: "cheddar cheese" },
            { qty: 1, unit: "tsp", item: "garlic powder" },
            { qty: 8, unit: "slice", item: "bacon, crumbled" },
            { qty: 8, unit: "slice", item: "cheddar cheese" },
            { qty: 8, unit: "hoagie roll" }
        ],
        instructions: [
            "Add the chicken, cream cheese, ranch seasoning, cheddar cheese and garlic powder to a slow cooker and cook on low for 7-8 hours or on high for 3-4 hours.",
            "Toast the hoagie rolls, scoop on the chicken and top with cheddar slice and crumbled bacon."
        ]
    },
    "Chili Cheese Casserole": {
        category: "Other",
        image: "chili-cheese-casserole.webp",
        cookTime: "2 hr on high",
        servings: 6,
        ingredients: [
            { qty: 1, unit: "bag", item: "Fritos", packageOz: 9.25 },
            { qty: 30, unit: "oz", item: "Nalley Original Chili" },
            { qty: 3, unit: "cup", item: "shredded sharp cheddar cheese" },
            { qty: 16, unit: "oz", item: "sour cream" },
            { qty: 1/2, unit: "cup", item: "diced white onion" }
        ],
        instructions: [
            measure => `Spray the slow cooker with non-stick spray. Sprinkle ${measure(1.5, "cup")} of Fritos over the bottom. Spoon on the chili, then layer half the onions, half the cheese, all the sour cream and the rest of the cheese and onions.`,
            "Cover and cook on high for 2 hours.",
            "Serve with the additional fritos on top. Enjoy!"
        ]
    },
    "Sausage and Peppers": {
        category: "Other",
        image: "sausage-and-peppers.webp",
        cookTime: "6–8 hr on low or 3–4 hr on high",
        servings: 10,
        ingredients: [
            { qty: 2, unit: "lb", item: "Italian sausage links" },
            { qty: 3, unit: "bell pepper", item: ", seeded and sliced into strips (I use a mix of red and green)" },
            { qty: 1, unit: "large red onion", item: ", sliced into strips" },
            { qty: 2, unit: "cup", item: "marinara sauce" },
            { qty: 1, unit: "tsp", item: "each of salt, garlic powder and Italian seasoning" },
            { qty: 1/8, unit: "tsp", item: "cayenne pepper (optional)" },
            { qty: 1, unit: "cup", item: "shredded Italian cheese blend, for serving (optional)" },
            { qty: 10, unit: "hoagie roll" }
        ],
        instructions: [
            "Add the Italian Sausage to the slow cooker.  Top with the bell peppers and onions.  Sprinkle on the salt, garlic, Italian seasoning, and cayenne if using.  Pour on the marinara sauce. Cover and cook on low for 6-8 hours or on high for 3-4 hours.",
            "If desired, toast the hoagie rolls under the broiler for 1-2 minutes.  Fill each roll with one sausage and desired amount of sauce.  Top with shredded cheese and broil for 1-2 more minutes until cheese is melted.  Serve immediately."
        ]
    },
};
