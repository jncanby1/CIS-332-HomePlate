const RECIPES = [
  {
    "id": "local-1",
    "title": "Creamy Garlic Pasta",
    "category": "Dinner",
    "time": "25 min",
    "level": "Easy",
    "image": "pasta",
    "description": "Homemade creamy garlic pasta.",
    "servings": 2,
    "ingredients": [
      "200 g pasta",
      "2 cloves garlic",
      "120 ml cream",
      "40 g parmesan"
    ],
    "instructions": "Boil pasta as directed. Sauté garlic in a little oil, add cream and parmesan, then toss with drained pasta.",
    "photoQuery": "creamy garlic pasta"
  },
  {
    "id": "local-2",
    "title": "Honey Soy Chicken",
    "category": "Dinner",
    "time": "35 min",
    "level": "Easy",
    "image": "chicken",
    "description": "Homemade honey soy chicken.",
    "servings": 2,
    "ingredients": [
      "300 g chicken breast",
      "2 tbsp soy sauce",
      "1 tbsp honey",
      "1 cup cooked rice"
    ],
    "instructions": "Dice chicken and cook in a skillet to 165°F. Add honey and soy sauce and simmer briefly. Serve over rice.",
    "photoQuery": "honey soy chicken"
  },
  {
    "id": "local-3",
    "title": "Berry Yogurt Bowl",
    "category": "Breakfast",
    "time": "10 min",
    "level": "Easy",
    "image": "breakfast",
    "description": "Homemade berry yogurt bowl.",
    "servings": 2,
    "ingredients": [
      "1 cup yogurt",
      "1 cup berries",
      "1/4 cup granola"
    ],
    "instructions": "Divide yogurt between bowls and top with berries and granola.",
    "photoQuery": "yogurt berries bowl"
  },
  {
    "id": "local-4",
    "title": "Crispy Potato Tacos",
    "category": "Lunch",
    "time": "30 min",
    "level": "Medium",
    "image": "tacos",
    "description": "Homemade crispy potato tacos.",
    "servings": 2,
    "ingredients": [
      "2 potatoes",
      "4 tortillas",
      "1 cup cabbage",
      "2 tbsp salsa"
    ],
    "instructions": "Dice potatoes, toss with oil and roast at 425°F until tender and crisp. Fill warm tortillas with potatoes, cabbage and salsa.",
    "photoQuery": "potato tacos"
  },
  {
    "id": "local-5",
    "title": "Chocolate Mug Cake",
    "category": "Dessert",
    "time": "8 min",
    "level": "Easy",
    "image": "cake",
    "description": "Homemade chocolate mug cake.",
    "servings": 1,
    "ingredients": [
      "4 tbsp flour",
      "2 tbsp cocoa",
      "2 tbsp sugar",
      "4 tbsp milk",
      "1 tbsp oil",
      "1/4 tsp baking powder"
    ],
    "instructions": "Mix in a large microwave-safe mug. Microwave in short intervals until the center is set and no wet batter remains. Cool before eating.",
    "photoQuery": "chocolate mug cake"
  },
  {
    "id": "local-6",
    "title": "Garden Veggie Wrap",
    "category": "Lunch",
    "time": "15 min",
    "level": "Easy",
    "image": "wrap",
    "description": "Homemade garden veggie wrap.",
    "servings": 2,
    "ingredients": [
      "2 tortillas",
      "1 carrot",
      "1/2 cucumber",
      "1/2 cup lettuce",
      "4 tbsp hummus"
    ],
    "instructions": "Slice vegetables, spread hummus on tortillas, fill and roll.",
    "photoQuery": "vegetable wrap sandwich"
  },
  {
    "id": "local-7",
    "title": "Banana Oatmeal",
    "category": "Breakfast",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade banana oatmeal.",
    "servings": 2,
    "ingredients": [
      "1 cup oats",
      "2 cups milk",
      "1 banana"
    ],
    "instructions": "Simmer oats in milk until tender. Top with sliced banana.",
    "photoQuery": "banana oatmeal"
  },
  {
    "id": "local-8",
    "title": "Avocado Toast",
    "category": "Breakfast",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade avocado toast.",
    "servings": 2,
    "ingredients": [
      "2 slices bread",
      "1 avocado",
      "1 tsp lemon juice"
    ],
    "instructions": "Toast bread. Mash avocado with lemon and spread on toast.",
    "photoQuery": "avocado toast"
  },
  {
    "id": "local-9",
    "title": "Scrambled Eggs",
    "category": "Breakfast",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade scrambled eggs.",
    "servings": 2,
    "ingredients": [
      "4 eggs",
      "1 tbsp butter",
      "2 slices toast"
    ],
    "instructions": "Whisk eggs. Cook in butter over low heat until set. Serve with toast.",
    "photoQuery": "scrambled eggs"
  },
  {
    "id": "local-10",
    "title": "Apple Cinnamon Oats",
    "category": "Breakfast",
    "time": "15 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade apple cinnamon oats.",
    "servings": 2,
    "ingredients": [
      "1 cup oats",
      "2 cups water",
      "1 apple",
      "1 tsp cinnamon"
    ],
    "instructions": "Simmer oats and diced apple until tender. Stir in cinnamon.",
    "photoQuery": "apple cinnamon oatmeal"
  },
  {
    "id": "local-11",
    "title": "Peanut Butter Smoothie",
    "category": "Breakfast",
    "time": "5 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade peanut butter smoothie.",
    "servings": 2,
    "ingredients": [
      "1 banana",
      "1 cup milk",
      "2 tbsp peanut butter"
    ],
    "instructions": "Blend until smooth and serve immediately.",
    "photoQuery": "peanut butter smoothie"
  },
  {
    "id": "local-12",
    "title": "Breakfast Quesadilla",
    "category": "Breakfast",
    "time": "15 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade breakfast quesadilla.",
    "servings": 2,
    "ingredients": [
      "2 tortillas",
      "3 eggs",
      "1/2 cup cheese"
    ],
    "instructions": "Scramble eggs until set. Place eggs and cheese inside tortillas and toast both sides.",
    "photoQuery": "breakfast quesadilla"
  },
  {
    "id": "local-13",
    "title": "Caprese Sandwich",
    "category": "Lunch",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade caprese sandwich.",
    "servings": 2,
    "ingredients": [
      "2 rolls",
      "1 tomato",
      "100 g mozzarella",
      "6 basil leaves"
    ],
    "instructions": "Slice tomato and mozzarella. Layer inside rolls with basil.",
    "photoQuery": "caprese sandwich"
  },
  {
    "id": "local-14",
    "title": "Chickpea Salad",
    "category": "Lunch",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade chickpea salad.",
    "servings": 2,
    "ingredients": [
      "1 can chickpeas",
      "1 cucumber",
      "1 tomato",
      "1 tbsp lemon juice"
    ],
    "instructions": "Drain chickpeas. Chop vegetables and toss with lemon juice and oil.",
    "photoQuery": "chickpea salad"
  },
  {
    "id": "local-15",
    "title": "Tuna Sandwich",
    "category": "Lunch",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade tuna sandwich.",
    "servings": 2,
    "ingredients": [
      "1 can tuna",
      "2 tbsp mayonnaise",
      "4 slices bread"
    ],
    "instructions": "Drain tuna and mix with mayonnaise. Spread on bread.",
    "photoQuery": "tuna sandwich"
  },
  {
    "id": "local-16",
    "title": "Black Bean Bowl",
    "category": "Lunch",
    "time": "15 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade black bean bowl.",
    "servings": 2,
    "ingredients": [
      "1 can black beans",
      "1 cup cooked rice",
      "1/2 cup salsa"
    ],
    "instructions": "Drain beans and heat with rice. Top with salsa.",
    "photoQuery": "black bean rice bowl"
  },
  {
    "id": "local-17",
    "title": "Tomato Soup",
    "category": "Lunch",
    "time": "25 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade tomato soup.",
    "servings": 2,
    "ingredients": [
      "1 can crushed tomatoes",
      "1 cup broth",
      "1/2 onion"
    ],
    "instructions": "Sauté diced onion. Add tomatoes and broth, simmer 15 minutes and blend carefully.",
    "photoQuery": "tomato soup"
  },
  {
    "id": "local-18",
    "title": "Cheese Quesadilla",
    "category": "Lunch",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade cheese quesadilla.",
    "servings": 2,
    "ingredients": [
      "2 tortillas",
      "1 cup shredded cheese"
    ],
    "instructions": "Fill tortillas with cheese and toast in a skillet until melted.",
    "photoQuery": "cheese quesadilla"
  },
  {
    "id": "local-19",
    "title": "Lemon Chicken",
    "category": "Dinner",
    "time": "30 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade lemon chicken.",
    "servings": 2,
    "ingredients": [
      "300 g chicken breast",
      "1 lemon",
      "1 tbsp olive oil"
    ],
    "instructions": "Season chicken with oil and lemon. Bake at 400°F until internal temperature reaches 165°F.",
    "photoQuery": "lemon chicken"
  },
  {
    "id": "local-20",
    "title": "Tomato Basil Pasta",
    "category": "Dinner",
    "time": "25 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade tomato basil pasta.",
    "servings": 2,
    "ingredients": [
      "200 g pasta",
      "1 can tomatoes",
      "2 cloves garlic",
      "6 basil leaves"
    ],
    "instructions": "Boil pasta. Sauté garlic and simmer tomatoes, then toss with pasta and basil.",
    "photoQuery": "tomato basil pasta"
  },
  {
    "id": "local-21",
    "title": "Vegetable Fried Rice",
    "category": "Dinner",
    "time": "20 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade vegetable fried rice.",
    "servings": 2,
    "ingredients": [
      "2 cups cooked rice",
      "1 cup frozen vegetables",
      "2 eggs",
      "2 tbsp soy sauce"
    ],
    "instructions": "Cook vegetables and scramble eggs until set. Add rice and soy sauce and heat thoroughly.",
    "photoQuery": "vegetable fried rice"
  },
  {
    "id": "local-22",
    "title": "Baked Salmon",
    "category": "Dinner",
    "time": "25 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade baked salmon.",
    "servings": 2,
    "ingredients": [
      "2 salmon fillets",
      "1 lemon",
      "1 tbsp oil"
    ],
    "instructions": "Season salmon and bake at 400°F until internal temperature reaches 145°F.",
    "photoQuery": "baked salmon"
  },
  {
    "id": "local-23",
    "title": "Bean Chili",
    "category": "Dinner",
    "time": "35 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade bean chili.",
    "servings": 2,
    "ingredients": [
      "2 cans beans",
      "1 can tomatoes",
      "1 onion",
      "1 tbsp chili powder"
    ],
    "instructions": "Sauté onion, add drained beans, tomatoes and seasoning. Simmer 25 minutes.",
    "photoQuery": "bean chili"
  },
  {
    "id": "local-24",
    "title": "Turkey Burgers",
    "category": "Dinner",
    "time": "25 min",
    "level": "Medium",
    "image": "",
    "description": "Homemade turkey burgers.",
    "servings": 2,
    "ingredients": [
      "300 g ground turkey",
      "2 buns",
      "2 lettuce leaves"
    ],
    "instructions": "Shape patties and cook to 165°F. Serve on buns with lettuce.",
    "photoQuery": "turkey burger"
  },
  {
    "id": "local-25",
    "title": "Roasted Vegetable Couscous",
    "category": "Dinner",
    "time": "35 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade roasted vegetable couscous.",
    "servings": 2,
    "ingredients": [
      "1 zucchini",
      "1 bell pepper",
      "1 cup couscous"
    ],
    "instructions": "Roast chopped vegetables at 425°F until tender. Prepare couscous as directed and combine.",
    "photoQuery": "vegetable couscous"
  },
  {
    "id": "local-26",
    "title": "Apple Crumble",
    "category": "Dessert",
    "time": "40 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade apple crumble.",
    "servings": 2,
    "ingredients": [
      "2 apples",
      "1/2 cup oats",
      "2 tbsp butter",
      "2 tbsp brown sugar"
    ],
    "instructions": "Slice apples into a baking dish. Mix oats, butter and sugar and scatter over apples. Bake at 350°F until tender.",
    "photoQuery": "apple crumble"
  },
  {
    "id": "local-27",
    "title": "Chocolate Strawberries",
    "category": "Dessert",
    "time": "20 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade chocolate strawberries.",
    "servings": 2,
    "ingredients": [
      "200 g strawberries",
      "100 g chocolate"
    ],
    "instructions": "Wash and dry berries. Melt chocolate gently, dip berries and chill until set.",
    "photoQuery": "chocolate covered strawberries"
  },
  {
    "id": "local-28",
    "title": "Banana Nice Cream",
    "category": "Dessert",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade banana nice cream.",
    "servings": 2,
    "ingredients": [
      "2 frozen bananas",
      "2 tbsp milk"
    ],
    "instructions": "Blend frozen banana with milk until creamy. Serve immediately.",
    "photoQuery": "banana ice cream"
  },
  {
    "id": "local-29",
    "title": "Cinnamon Toast",
    "category": "Dessert",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade cinnamon toast.",
    "servings": 2,
    "ingredients": [
      "2 slices bread",
      "1 tbsp butter",
      "1 tbsp sugar",
      "1/2 tsp cinnamon"
    ],
    "instructions": "Toast bread, spread butter and sprinkle cinnamon sugar.",
    "photoQuery": "cinnamon toast"
  },
  {
    "id": "local-30",
    "title": "Yogurt Parfait",
    "category": "Dessert",
    "time": "10 min",
    "level": "Easy",
    "image": "",
    "description": "Homemade yogurt parfait.",
    "servings": 2,
    "ingredients": [
      "1 cup yogurt",
      "1/2 cup berries",
      "2 tbsp honey"
    ],
    "instructions": "Layer yogurt and berries in glasses and drizzle with honey.",
    "photoQuery": "yogurt parfait"
  },
  {
    "id": "local-31",
    "title": "Chicken Alfredo",
    "category": "Dinner",
    "time": "35 min",
    "level": "Medium",
    "image": "",
    "description": "Enjoy a Olive Garden menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "8 oz fettuccine",
      "2 chicken breasts",
      "1 cup heavy cream",
      "1/2 cup parmesan",
      "2 cloves garlic"
    ],
    "instructions": "Cook pasta as directed. Season chicken and cook to 165°F. Sauté garlic, add cream and parmesan, simmer gently, and toss with pasta. Slice chicken over pasta.",
    "restaurant": "Olive Garden",
    "photoQuery": "chicken alfredo"
  },
  {
    "id": "local-32",
    "title": "Chicken Burrito Bowl",
    "category": "Lunch",
    "time": "30 min",
    "level": "Easy",
    "image": "",
    "description": "Enjoy a Chipotle menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "2 chicken breasts",
      "1 cup cooked rice",
      "1 cup black beans",
      "1/2 cup salsa",
      "1 lime",
      "1 tsp cumin"
    ],
    "instructions": "Season chicken with cumin and cook to 165°F. Toss warm rice with lime juice. Divide rice, beans, sliced chicken and salsa between bowls.",
    "restaurant": "Chipotle",
    "photoQuery": "chicken burrito bowl"
  },
  {
    "id": "local-33",
    "title": "Alice Springs-Style Chicken",
    "category": "Dinner",
    "time": "40 min",
    "level": "Medium",
    "image": "",
    "description": "Enjoy a Outback Steakhouse menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "2 chicken breasts",
      "4 slices bacon",
      "1 cup sliced mushrooms",
      "1/2 cup shredded cheese",
      "3 tbsp honey mustard"
    ],
    "instructions": "Cook bacon until crisp. Sauté mushrooms. Sear chicken, brush with honey mustard, top with mushrooms, bacon and cheese. Bake at 400°F until chicken reaches 165°F.",
    "restaurant": "Outback Steakhouse",
    "photoQuery": "alice springs chicken"
  },
  {
    "id": "local-34",
    "title": "Crispy Chicken Sandwich",
    "category": "Lunch",
    "time": "35 min",
    "level": "Medium",
    "image": "",
    "description": "Enjoy a Chick-fil-A menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "2 chicken breast cutlets",
      "1/2 cup flour",
      "1 egg",
      "2 buns",
      "pickle slices",
      "oil for shallow frying"
    ],
    "instructions": "Dip chicken in beaten egg and seasoned flour. Shallow fry carefully until golden and chicken reaches 165°F. Drain and serve on buns with pickles.",
    "restaurant": "Chick-fil-A",
    "photoQuery": "fried chicken sandwich"
  },
  {
    "id": "local-35",
    "title": "Crunchwrap-Style Beef Wrap",
    "category": "Dinner",
    "time": "30 min",
    "level": "Easy",
    "image": "",
    "description": "Enjoy a Taco Bell menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "8 oz ground beef",
      "2 large flour tortillas",
      "2 tostada shells",
      "1/2 cup shredded cheese",
      "1 cup lettuce",
      "1/4 cup sour cream"
    ],
    "instructions": "Cook beef to 160°F and season. Layer beef, cheese, tostada, sour cream and lettuce on tortillas. Fold edges inward and toast seam-side down, then flip.",
    "restaurant": "Taco Bell",
    "photoQuery": "crunchwrap"
  },
  {
    "id": "local-36",
    "title": "Orange Chicken",
    "category": "Dinner",
    "time": "35 min",
    "level": "Medium",
    "image": "",
    "description": "Enjoy a Panda Express menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "2 chicken breasts",
      "1/3 cup cornstarch",
      "1/2 cup orange juice",
      "2 tbsp soy sauce",
      "1 tbsp sugar",
      "1 tsp ginger"
    ],
    "instructions": "Coat diced chicken in cornstarch and pan-fry until 165°F. Simmer juice, soy sauce, sugar and ginger until slightly thickened. Toss with chicken.",
    "restaurant": "Panda Express",
    "photoQuery": "orange chicken"
  },
  {
    "id": "local-37",
    "title": "Buttermilk Pancakes",
    "category": "Breakfast",
    "time": "20 min",
    "level": "Easy",
    "image": "",
    "description": "Enjoy a IHOP menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "1 cup flour",
      "1 tsp baking powder",
      "1/4 tsp baking soda",
      "1 cup buttermilk",
      "1 egg",
      "1 tbsp melted butter"
    ],
    "instructions": "Whisk dry ingredients and wet ingredients separately, then combine gently. Cook small portions on a greased skillet until bubbles form, flip and cook through.",
    "restaurant": "IHOP",
    "photoQuery": "buttermilk pancakes"
  },
  {
    "id": "local-38",
    "title": "Cinnamon Honey Butter Rolls",
    "category": "Lunch",
    "time": "15 min",
    "level": "Easy",
    "image": "",
    "description": "Enjoy a Texas Roadhouse menu favorite at home.",
    "servings": 2,
    "ingredients": [
      "4 fully baked dinner rolls",
      "4 tbsp softened butter",
      "1 tbsp honey",
      "1/2 tsp cinnamon"
    ],
    "instructions": "Warm rolls according to package directions. Whip butter with honey and cinnamon and serve alongside rolls.",
    "restaurant": "Texas Roadhouse",
    "photoQuery": "dinner rolls"
  }
];
