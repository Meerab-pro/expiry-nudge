// recipes.js — simple recipe ideas for the "Use tonight" card.
//
// `uses` lists the food groups (the `cat` in foods.js) or exact foods (the `id`) that work in it.
// `base` (optional): foods that ARE the dish (bread in French toast). They count as used,
//   but aren't put in "{list}", so it never says "top the bread with bread".
// `must` (optional): the recipe only shows if one of these foods is going off soon,
//   so "Banana pancakes" never appears when you have no bananas.
// The app scores every recipe against the 3 foods going off soonest and shows the best one.
// "{list}" in a step is replaced with the names of your foods, e.g. "spinach and chicken".

const RECIPES = [
  {
    title: "Quick stir-fry", emoji: "🥘",
    uses: ["veg", "leafy", "meat", "fish", "tofu", "egg", "herb", "root", "grain"],
    extra: "oil, soy sauce, rice or noodles",
    steps: [
      "Get the {list} ready: cut veg and any whole meat into bite-size pieces.",
      "Heat 1 tablespoon of oil in a big pan on high heat.",
      "Cook any meat, fish or tofu first until it's cooked all the way through.",
      "Add the vegetables and stir for 3–4 minutes, until just soft.",
      "Add a splash of soy sauce and serve over rice or noodles.",
    ],
  },
  {
    title: "Cheesy frittata", emoji: "🍳",
    uses: ["egg", "veg", "leafy", "cheese", "milk", "cream", "deli", "herb", "root"],
    extra: "4–6 eggs, salt and pepper",
    steps: [
      "Chop the {list} into small pieces.",
      "Whisk 4–6 eggs with a splash of milk, salt and pepper.",
      "Soften the chopped food in an oven-safe pan with a little oil for 3 minutes.",
      "Pour in the eggs, cook on low for 5 minutes, then put the pan under the grill until the top is set.",
    ],
  },
  {
    title: "Creamy pasta", emoji: "🍝",
    base: ["grain"], // the main thing, not listed as a topping or filling
    uses: ["veg", "leafy", "cheese", "cream", "meat", "fish", "deli", "herb", "sauce", "grain", "milk"],
    extra: "dried pasta, garlic, olive oil",
    steps: [
      "Boil the pasta in salty water.",
      "While it cooks, fry the {list} in olive oil with some garlic (cook meat or fish all the way through).",
      "Save a cup of the pasta water, then drain the pasta.",
      "Mix everything in the pan with a little pasta water until glossy.",
    ],
  },
  {
    title: "Fried rice", emoji: "🍚",
    base: ["grain"], // the main thing, not listed as a topping or filling
    uses: ["grain", "egg", "veg", "meat", "deli", "fish", "tofu", "herb", "root"],
    extra: "cooked rice (day-old is best), soy sauce, 2 eggs",
    steps: [
      "Chop the {list} small.",
      "Fry them in a hot pan with a little oil until cooked.",
      "Push everything to one side, scramble 2 eggs in the space.",
      "Add the rice and soy sauce and stir-fry for 3 minutes until hot.",
    ],
  },
  {
    title: "Quesadillas", emoji: "🫓",
    base: ["tortilla"], // the main thing, not listed as a topping or filling
    uses: ["tortilla", "cheese", "meat", "deli", "veg", "leafy", "dip", "herb", "cream"],
    extra: "tortillas and grated cheese",
    steps: [
      "Cook any raw meat first, then chop the {list} small.",
      "Lay a tortilla in a dry pan, cover half with cheese and the filling.",
      "Fold it over and cook 2–3 minutes per side until golden and melty.",
      "Cut into triangles and dip in salsa or sour cream.",
    ],
  },
  {
    title: "Fruity smoothie", emoji: "🥤",
    uses: ["fruit", "berry", "yogurt", "milk", "leafy", "drink"],
    extra: "a handful of ice, a little honey",
    steps: [
      "Peel and chop the {list}.",
      "Put everything in a blender with a handful of ice.",
      "Blend until smooth. Add a splash of milk or juice if it's too thick.",
    ],
  },
  {
    title: "Fruit salad", emoji: "🍉",
    uses: ["fruit", "berry", "yogurt", "cream", "herb"],
    must: ["fruit", "berry"],
    extra: "a squeeze of lemon or orange juice",
    steps: [
      "Wash, peel and cut the {list} into bite-size pieces.",
      "Put it all in a bowl with a squeeze of lemon or orange juice so it stays fresh.",
      "Add a few chopped mint leaves if you have them, and serve with yogurt or cream.",
    ],
  },
  {
    title: "Banana pancakes", emoji: "🥞",
    base: ["bananas"], // the main thing, not listed as a topping or filling
    uses: ["bananas", "egg", "milk", "berry", "yogurt", "cream", "fruit"],
    must: ["bananas"],
    extra: "2 eggs, a pinch of cinnamon, a little butter",
    steps: [
      "Mash 1 ripe banana and whisk in 2 eggs and a pinch of cinnamon.",
      "Melt a little butter in a pan on medium heat.",
      "Pour in small pancakes and cook 1–2 minutes per side until golden.",
      "Serve topped with the {list}.",
    ],
  },
  {
    title: "Fruit crumble", emoji: "🥧",
    uses: ["fruit", "berry", "cream", "yogurt"],
    must: ["fruit", "berry"],
    extra: "flour, butter, sugar, oats",
    steps: [
      "Heat the oven to 180°C (350°F).",
      "Chop the {list} and put them in a baking dish with a spoon of sugar.",
      "Rub 100 g flour with 50 g butter until crumbly, then mix in 50 g sugar and a handful of oats.",
      "Sprinkle on top and bake 30 minutes until golden and bubbling.",
    ],
  },
  {
    title: "Big bowl salad", emoji: "🥗",
    uses: ["leafy", "veg", "cheese", "fruit", "berry", "deli", "egg", "herb", "fish", "dip", "root"],
    extra: "olive oil, lemon juice or vinegar, salt",
    steps: [
      "Wash and chop the {list}.",
      "Toss everything in a big bowl.",
      "Shake 3 spoons of olive oil with 1 spoon of lemon juice and a pinch of salt.",
      "Pour over the salad just before eating.",
    ],
  },
  {
    title: "Clear-the-fridge soup", emoji: "🍲",
    uses: ["veg", "root", "leafy", "meat", "herb", "grain", "cream", "other"],
    extra: "a stock cube, water",
    steps: [
      "Chop the {list} into small chunks.",
      "Soften them in a big pot with a little oil for 5 minutes.",
      "Cover with water, add a stock cube and simmer for 20 minutes (until any meat is cooked through).",
      "Blend for a smooth soup, or leave it chunky.",
    ],
  },
  {
    title: "Toasted sandwiches", emoji: "🥪",
    base: ["bread"], // the main thing, not listed as a topping or filling
    uses: ["bread", "cheese", "deli", "egg", "leafy", "veg", "dip", "tortilla"],
    extra: "bread and butter",
    steps: [
      "Butter the outside of two slices of bread.",
      "Fill with the {list}.",
      "Cook in a pan on medium heat, pressing down, 3 minutes per side until golden.",
    ],
  },
  {
    title: "Yogurt and fruit bowl", emoji: "🥣",
    base: ["yogurt"], // the main thing, not listed as a topping or filling
    uses: ["yogurt", "fruit", "berry", "milk", "cream"],
    extra: "oats or granola, honey",
    steps: [
      "Spoon yogurt into a bowl.",
      "Top with the {list}, chopped.",
      "Add a handful of oats or granola and a drizzle of honey.",
    ],
  },
  {
    title: "One-tray roast", emoji: "🍗",
    uses: ["meat", "fish", "veg", "root", "herb", "tofu"],
    extra: "olive oil, salt and pepper",
    steps: [
      "Heat the oven to 200°C (400°F).",
      "Cut the {list} into similar-size pieces and spread on a baking tray.",
      "Toss with olive oil, salt and pepper.",
      "Roast 25–35 minutes, turning once, until golden and any meat or fish is cooked through.",
    ],
  },
  {
    title: "French toast", emoji: "🍞",
    base: ["bread"], // the main thing, not listed as a topping or filling
    uses: ["bread", "egg", "milk", "berry", "fruit", "cream", "yogurt"],
    extra: "2 eggs, a splash of milk, cinnamon",
    steps: [
      "Whisk 2 eggs with a splash of milk and a pinch of cinnamon.",
      "Dip slices of bread in the mix.",
      "Fry in a buttered pan 2–3 minutes per side until golden.",
      "Serve topped with the {list}.",
    ],
  },
  {
    title: "Leftovers night", emoji: "🍽️",
    uses: ["other", "drink", "dip", "sauce"],
    extra: "nothing — just heat and eat",
    steps: [
      "Heat the {list} until steaming hot all the way through.",
      "Add a side of whatever fresh veg you have.",
    ],
  },
];
