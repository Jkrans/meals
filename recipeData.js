
// Recipe objects
let recipes = {
    "Hot Potato Soup": {
        category: "Soup",
        image: "hot-potato-soup.webp",
        cookTime: "8+ hr on low",
        finish: "Then 30 min with the cream cheese",
        ingredients: [
            "1 (30 oz.) bag frozen hash-brown potatoes (I used cubed)",
            "2 (14 oz.) cans chicken broth (see Note)",
            "1 (10.75 oz.) can cream of chicken soup",
            "1/4 teaspoon ground black pepper (more to taste)",
            "1 (8oz) package cream cheese (softened)",
            "Optional Toppings: cheese , bacon, sliced green onions"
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
        ingredients: [
            "20 oz tortellini",
            "1 lb Italiian ground sausage",
            "1 8 oz package cream cheese; cubed",
            "2 cans Italian style diced tomatoes; undrained",
            "10 oz bag fresh spinach"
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
        ingredients: [
            "1 pound lean ground beef",
            "salt and pepper",
            "1 bell pepper chopped",
            "15 ounce can crushed tomatoes",
            "1 cup jarred salsa I used mild",
            "15 ounce can corn drained",
            "3 tablespoons taco seasoning",
            "2 ½ cups water or low sodium chicken broth I used one 14.5 ounce can chicken broth plus enough water to total 2 ½ cups",
            "12 ounces shell pasta shapes whole grain or white",
            "1 cup shredded cheddar cheese",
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
        ingredients: [
            "2 1/2 c milk",
            "12 oz evaporated milk",
            "1 tsp kosher salt",
            "1/2 tsp pepper",
            "1 lb elbow macaroni",
            "1/4 c butter (1/2 stick) cubed",
            "12 oz sharp cheddar cheese",
            "4 oz Velveeta cheese cubed",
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
        ingredients: [
            "1 pound macaroni uncooked (BUT it IS better if you cooked it a couple minutes)",
            "3 cups milk",
            "½ stick butter melted",
            "1 package cream cheese (softened and cut into small chunks)",
            "2-4 cups shredded cheddar",
            "1 pound precooked ground beef",
            "1-2 cups shredded mozzarella optional",
            "3 ribs celery diced (optional)",
            "1 bell pepper diced (optional)",
            "1 tbsp red wine vinegar (optional, but adds a nice punch)",
            "2-3 tsp smoked paprika (less if you prefer a milder flavor)",
            "2-3 tsp garlic powder (less if you prefer a milder flavor)",
            "salt and pepper to taste",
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
        ingredients: [
            "2 (25 ounce) jars of pasta sauce",
            "15 oz tomato sauce",
            "1 pound UNCOOKED penne pasta",
            "15 oz ricotta cheese",
            "2 eggs",
            "1/3 cup freshly chopped basil",
            "2 cups of freshly grated parmesan cheese",
            "1 cup grated Asiago cheese (or use shredded mozzarella)",
        ],
        instructions: [
            "Combine ricotta, eggs, and basil in a bowl and stir well",
            "In a large bowl, combine both pasta sauces and tomato sauce together.",
            "Grate Parmesan cheese (I used around 2 cups) and set aside.",
            "Grease the inside of a 6 qt slow cooker (I used vegan butter spread but you can use whatever you have)",
            "Add 2⅓ cups of pasta sauce to the bottom of the slow cooker",
            "Add ⅓ of the uncooked penne.",
            "Dot on half of the ricotta mixture and spread out evenly.",
            "Add half of the Parmesan cheese (1 cup)",
            "Add another 2⅓ cups of sauce mixture",
            "Add an additional ⅓ of the uncooked penne.",
            "Dot on the remaining ricotta and spread out.",
            "Sprinkle on the remaining parmesan cheese (1 cup)",
            "Add the last ⅓ of the uncooked penne.",
            "Top with the remaining 2⅓ cups of sauce mixtur",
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
        ingredients: [
            "2 lbs ground beef",
            "1 tsp garlic - minced",
            "1 (8 oz) cream cheese -softened",
            "1/2 cup sour cream",
            "2 tsp parsley",
            "1 (14 oz) can chicken broth",
            "2 (24 oz) jars spaghetti sauce",
            "1 cup water",
            "1 (16 oz) package spaghetti noodles",
            "3 cups shredded cheese (I use a mixture of mozzarella and cheddar)",
        ],
        instructions: [
            "Pour 1/2 of one jar of spaghetti sauce in the bottom of the crockpot",
            "Brown ground beef with minced garlic",
            "In a medium-sized bowl mix together softened cream cheese, sour cream, parsley and chicken broth ",
            "Break spaghetti noodles and half and layer half of the noodles over the spaghetti sauce in the crockpot.",
            "Dump the other half of spaghetti sauce over the noodles.",
            "Next layer half of the ground beef mixture on top",
            "layer the entire cream cheese mixture on top of the beef.",
            "layer the other half of the noodles on top of the cream cheese mixture",
            "Add the full 24 oz jar of spaghetti sauce left on top along with the 1 cup of water",
            "Add the rest of the ground beef mixture on top",
            "Lastly, add the 3 cups of cheese on top and cook on LOW for 4-6 hours.",
            "*Make sure to stir the noodles several times during cooking to make sure all the noodles are covered and cook evenly.",
        ]
    },
    "Chicken Enchilada Casserole": {
        category: "Chicken",
        image: "chicken-enchilada-casserole.webp",
        cookTime: "8 hr on low or 4 hr on high",
        finish: "Then 40–60 min on low",
        ingredients: [
            "1.5 lbs. boneless skinless raw chicken breasts",
            "28 oz. can Red Enchilada Sauce I use El Pato Brand",
            "Add these items at the end:",
            "10 corn tortillas I used an entire 11.7 ounce bag",
            "3 cups grated cheddar cheese divided",
            "3.8 oz. can black olives divided",
        ],
        instructions: [
            "Put the chicken breasts and the enchilada sauce in your slow cooker.",
            "Cook on HIGH for 4 hours or LOW for 8 hours.",
            "Shred the chicken with 2 forks right in the slow cooker.",
            "Cut the tortillas in to strips, add to chicken and sauce. Stir.",
            "Add 1 cup of cheese and half the olives into the sauce and chicken mixture. Stir again.",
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
        ingredients: [
            "One 32 ounce bag frozen tater tots",
            "6 slices thick-cut bacon",
            "3 large boneless skinless chicken breasts, cut into 1-inch cubes",
            "3/4 teaspoon salt",
            "1/2 teaspoon pepper",
            "1 teaspoon garlic powder",
            "1 teaspoons onion powder",
            "2 cups 8 ounces shredded cheddar cheese or Colby jack cheese blend",
            "2/3 cup 2% milk whole milk would be fine too",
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
        ingredients: [
            "2  pounds boneless skinless chicken breasts",
            "1 packet (1 ounce) of your favorite taco seasoning or use homemade",
            "10 ounce can of Rotel with lime juice and cilantro (you can use Original Rotel too, or use homemade",
            "4 ounce can mild diced green chiles",
            "1/2  cup chicken broth",
            "3/4 cup salsa con queso  – use your favorite brand or use homemade ",
            "taco shells, hard or soft",
            "favorite toppings – lettuce, tomato, cheddar cheese, onions, jalapenos, sour cream, guacamole, fresh lime, cilantro, hot sauce, queso"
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
        ingredients: [
            "1.5 lbs. boneless skinless chicken breasts",
            "2 10.5-oz cans cream of chicken soup (don't add water)",
            "1/2 cup chicken broth",
            "1/4 tsp. pepper",
            "1/2 tsp. dried leaf tarragon can substitute oregano or thyme here",
            "1.5 cups sliced mushrooms",
            "1 small sweet yellow onion diced",
            "Add at the end:",
            "1 cup sour cream",
            "2 cups shredded cheddar cheese divided",
            "1 lb. penne pasta cooked according to package directions on the stove-top",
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
        ingredients: [
            "1 pound boneless skinless chicken breasts about 2 large breasts",
            "2 tablespoons of olive oil",
            "3 teaspoons of onion powder",
            "2 teaspoons of garlic powder",
            "3 teaspoons of chili powder",
            "2 teaspoons of cumin",
            "1 teaspoon of kosher salt and freshly ground pepper to taste",
            "3 cups of low-sodium chicken broth",
            "1 15 oz can of diced tomatoes drained",
            "1 14 oz can of black beans drained and rinsed",
            "2 3/4 cups of instant whole grain brown rice",
            "1 1/2 cups of shredded colby jack cheese"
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
        ingredients: [
            "2 lbs boneless, skinless  chicken breasts",
            "1 cup  BBQ sauce",
            "1/4 cup Zesty Italian dressing",
            "1/4 cup brown sugar",
            "1 tbsp Worcestershire sauce",
            "salt to taste",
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
        ingredients: [
            "2 medium-large chicken breasts",
            "3-4 cups refrigerated cheese tortellini",
            "2 jars alfredo sauce"
        ],
        instructions: [
            "Place 2 medium-sized, thawed chicken breasts into your slow cooker.",
            "Cover and cook on LOW for 6 hours or HIGH for 4 hours.",
            "Shred the chicken once cooked.",
            "About an hour before you serve add 2 jars (approximately 3-4 cups) of alfredo sauce and the tortellini."
        ]
    },
    "Zesty Italian Chicken": {
        category: "Chicken",
        image: "zesty-italian-chicken.webp",
        cookTime: "6–8 hr on low",
        ingredients: [
            "4 boneless chicken breasts frozen is fine",
            "10.5 oz cream of chicken soup",
            ".6 oz Good Seasons Zesty Italian salad dressing mix",
            "1 c milk",
            "8 oz cream cheese",
            "1 tsp Lawry's Seasoning Salt optional"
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
        ingredients: [
            "4 boneless, skinless chicken breasts",
            "6 medium Russet or Yukon Gold potatoes, not peeled, cut into chunks",
            "2.5 cups baby carrots",
            "1 large (23 oz.) can condensed cream of chicken soup",
            "1 (1 oz.) packet dry ranch dressing mix",
            "½ cup whole milk",
            "2 Tbsp butter",
            "fresh thyme, for garnish"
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
        ingredients: [
            "1 1/2 lbs. chicken breasts",
            "1/2 tsp. salt",
            "1/4 tsp. pepper",
            "1 cup jarred pesto I used Mezzetta",
            "1/4 cup salted butter",
            "1/2 lemon",
            "These items don't get added until the end",
            "1 lb. rotini cooked and drained",
            "1/2 cup parmesan",
            "2 cups shredded mozzarella",
            "1/4 tsp. dried basil to garnish"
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
        ingredients: [
            "3 chicken breasts boneless skinless",
            "16 ounces cream cheese 2 boxes",
            "1 packet ranch seasoning",
            "1 cup cheddar cheese",
            "1 teaspoon garlic powder",
            "8 slices bacon crumbled",
            "8 slices cheddar cheese",
            "8 hoagie rolls"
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
        ingredients: [
            "9 1/4 oz. bag fritos",
            "30 oz. Nalley Original Chili",
            "3 cups shredded sharp cheddar cheese",
            "16 oz. sour cream",
            "1/2 cup diced white onion"
        ],
        instructions: [
            "Spray slow cooker with non-stick spray. Sprinkle 1.5 cups of fritos to the bottom of the slow cooker. Then spoon over the chili. Then sprinkle over half the onions. Sprinkle over half of the cheese. Spread over all the sour cream. Top with the rest of the cheese and onions.",
            "Cover and cook on high for 2 hours.",
            "Serve with the additional fritos on top. Enjoy!"
        ]
    },
    "Sausage and Peppers": {
        category: "Other",
        image: "sausage-and-peppers.webp",
        cookTime: "6–8 hr on low or 3–4 hr on high",
        ingredients: [
            "2 Pounds Italian Sausage Links",
            "3 Bell Peppers, I use a mix of red and green Seeded and sliced into strips",
            "1 Large Red Onion, Sliced into strips",
            "2 Cups Marinara Sauce",
            "1 Teaspoon Each Salt, Garlic Powder, Italian Seasoning",
            "1/8 Teaspoon Cayenne Pepper, Optional",
            "1 Cup Shredded Italian Cheese Blend, For serving, optional",
            "10 Hoagie rolls"
        ],
        instructions: [
            "Add the Italian Sausage to the slow cooker.  Top with the bell peppers and onions.  Sprinkle on the salt, garlic, Italian seasoning, and cayenne if using.  Pour on the marinara sauce. Cover and cook on low for 6-8 hours or on high for 3-4 hours.",
            "If desired, toast the hoagie rolls under the broiler for 1-2 minutes.  Fill each roll with one sausage and desired amount of sauce.  Top with shredded cheese and broil for 1-2 more minutes until cheese is melted.  Serve immediately."
        ]
    },
};
