// foods.js — the built-in food list.
//
// Each food has:
//   days  how many days it usually stays good after you buy it, stored where `keep` says.
//         Numbers are rounded from the USDA FoodKeeper guide (we use the shorter end of
//         each range, to be safe).
//   cat   a group, used to pick a recipe ("berry", "meat", "leafy" ...)
//   keys  words that can appear on a receipt or in a typed list for this food.
//         Longer keys win, so "cream cheese" beats "cheese" and "sour cream" beats "cream".

const FOODS = [
  // Dairy and eggs
  { id: "milk",          name: "Milk",            emoji: "🥛", days: 7,  keep: "fridge",  cat: "milk",     keys: ["milk", "skim milk", "whole milk", "doodh"] },
  { id: "plant-milk",    name: "Plant milk",      emoji: "🥛", days: 7,  keep: "fridge",  cat: "milk",     keys: ["almond milk", "oat milk", "soy milk", "oatmilk", "coconut milk"] },
  { id: "yogurt",        name: "Yogurt",          emoji: "🥣", days: 14, keep: "fridge",  cat: "yogurt",   keys: ["yogurt", "yoghurt", "greek yogurt", "skyr", "dahi", "curd", "laban", "labneh"] },
  { id: "butter",        name: "Butter",          emoji: "🧈", days: 60, keep: "fridge",  cat: "cream",    keys: ["butter", "makhan"] },
  { id: "hard-cheese",   name: "Cheese",          emoji: "🧀", days: 28, keep: "fridge",  cat: "cheese",   keys: ["cheese", "cheddar", "swiss", "parmesan", "gouda", "colby", "monterey jack", "shredded cheese"] },
  { id: "soft-cheese",   name: "Soft cheese",     emoji: "🧀", days: 7,  keep: "fridge",  cat: "cheese",   keys: ["brie", "feta", "goat cheese", "ricotta", "camembert", "paneer", "halloumi", "queso fresco"] },
  { id: "mozzarella",    name: "Mozzarella",      emoji: "🧀", days: 7,  keep: "fridge",  cat: "cheese",   keys: ["mozzarella", "string cheese", "burrata"] },
  { id: "cream-cheese",  name: "Cream cheese",    emoji: "🧀", days: 14, keep: "fridge",  cat: "cheese",   keys: ["cream cheese"] },
  { id: "cottage",       name: "Cottage cheese",  emoji: "🥣", days: 7,  keep: "fridge",  cat: "cheese",   keys: ["cottage cheese", "cottage"] },
  { id: "sour-cream",    name: "Sour cream",      emoji: "🥣", days: 14, keep: "fridge",  cat: "cream",    keys: ["sour cream", "creme fraiche"] },
  { id: "cream",         name: "Cream",           emoji: "🥛", days: 7,  keep: "fridge",  cat: "cream",    keys: ["cream", "heavy cream", "whipping cream", "half and half", "single cream", "double cream", "malai"] },
  { id: "eggs",          name: "Eggs",            emoji: "🥚", days: 21, keep: "fridge",  cat: "egg",      keys: ["egg", "eggs", "anda", "ande"] },

  // Meat, fish and tofu
  { id: "chicken",       name: "Chicken",         emoji: "🍗", days: 2,  keep: "fridge",  cat: "meat",     keys: ["chicken", "chicken breast", "chicken thigh", "chicken thighs", "drumstick", "drumsticks", "chicken wings", "murgh", "murg", "pollo"] },
  { id: "ground-beef",   name: "Ground beef",     emoji: "🥩", days: 2,  keep: "fridge",  cat: "meat",     keys: ["ground beef", "beef mince", "mince", "hamburger", "burger patties", "lean beef", "keema", "kheema", "qeema", "minced meat", "minced beef"] },
  { id: "ground-turkey", name: "Ground turkey",   emoji: "🥩", days: 2,  keep: "fridge",  cat: "meat",     keys: ["ground turkey", "turkey mince"] },
  { id: "steak",         name: "Steak",           emoji: "🥩", days: 3,  keep: "fridge",  cat: "meat",     keys: ["steak", "beef", "sirloin", "ribeye", "stew beef", "roast beef joint"] },
  { id: "pork",          name: "Pork",            emoji: "🥩", days: 3,  keep: "fridge",  cat: "meat",     keys: ["pork", "pork chop", "pork chops", "pork loin", "ribs"] },
  { id: "lamb",          name: "Lamb",            emoji: "🥩", days: 3,  keep: "fridge",  cat: "meat",     keys: ["lamb", "lamb chops", "mutton", "gosht", "goat meat"] },
  { id: "sausages",      name: "Sausages",        emoji: "🌭", days: 2,  keep: "fridge",  cat: "meat",     keys: ["sausage", "sausages", "bratwurst", "chorizo"] },
  { id: "bacon",         name: "Bacon",           emoji: "🥓", days: 7,  keep: "fridge",  cat: "deli",     keys: ["bacon"] },
  { id: "hot-dogs",      name: "Hot dogs",        emoji: "🌭", days: 7,  keep: "fridge",  cat: "deli",     keys: ["hot dog", "hot dogs", "franks", "wieners"] },
  { id: "ham",           name: "Sliced ham",      emoji: "🥪", days: 3,  keep: "fridge",  cat: "deli",     keys: ["ham", "deli ham", "sliced ham"] },
  { id: "deli-turkey",   name: "Sliced turkey",   emoji: "🥪", days: 3,  keep: "fridge",  cat: "deli",     keys: ["turkey", "deli turkey", "sliced turkey", "turkey breast", "sliced chicken"] },
  { id: "salami",        name: "Salami",          emoji: "🍕", days: 21, keep: "fridge",  cat: "deli",     keys: ["salami", "pepperoni"] },
  { id: "fish",          name: "Fish",            emoji: "🐟", days: 2,  keep: "fridge",  cat: "fish",     keys: ["fish", "cod", "tilapia", "haddock", "pollock", "halibut", "fish fillet", "machli", "machhli", "tilapia fillet"] },
  { id: "salmon",        name: "Salmon",          emoji: "🍣", days: 2,  keep: "fridge",  cat: "fish",     keys: ["salmon", "salmon fillet", "salmon fillets"] },
  { id: "shrimp",        name: "Shrimp",          emoji: "🦐", days: 2,  keep: "fridge",  cat: "fish",     keys: ["shrimp", "prawn", "prawns", "jhinga"] },
  { id: "tofu",          name: "Tofu",            emoji: "🍱", days: 5,  keep: "fridge",  cat: "tofu",     keys: ["tofu", "tempeh"] },

  // Vegetables
  { id: "lettuce",       name: "Lettuce",         emoji: "🥬", days: 7,  keep: "fridge",  cat: "leafy",    keys: ["lettuce", "romaine", "iceberg", "salad mix", "spring mix", "mixed greens", "salad leaves"] },
  { id: "spinach",       name: "Spinach",         emoji: "🥬", days: 5,  keep: "fridge",  cat: "leafy",    keys: ["spinach", "baby spinach", "palak", "saag"] },
  { id: "kale",          name: "Kale",            emoji: "🥬", days: 5,  keep: "fridge",  cat: "leafy",    keys: ["kale", "arugula", "rocket", "chard"] },
  { id: "cabbage",       name: "Cabbage",         emoji: "🥬", days: 14, keep: "fridge",  cat: "leafy",    keys: ["cabbage", "red cabbage", "bok choy", "pak choi", "patta gobi", "band gobi", "spring greens"] },
  { id: "broccoli",      name: "Broccoli",        emoji: "🥦", days: 5,  keep: "fridge",  cat: "veg",      keys: ["broccoli", "broc", "broccoli crowns", "calabrese"] },
  { id: "cauliflower",   name: "Cauliflower",     emoji: "🥦", days: 5,  keep: "fridge",  cat: "veg",      keys: ["cauliflower", "gobi", "phool gobi"] },
  { id: "carrots",       name: "Carrots",         emoji: "🥕", days: 21, keep: "fridge",  cat: "root",     keys: ["carrot", "carrots", "baby carrots", "gajar"] },
  { id: "celery",        name: "Celery",          emoji: "🥬", days: 14, keep: "fridge",  cat: "veg",      keys: ["celery"] },
  { id: "cucumber",      name: "Cucumber",        emoji: "🥒", days: 7,  keep: "fridge",  cat: "veg",      keys: ["cucumber", "cucumbers", "cuke", "kheera", "khira"] },
  { id: "tomatoes",      name: "Tomatoes",        emoji: "🍅", days: 5,  keep: "counter", cat: "veg",      keys: ["tomato", "tomatoes", "cherry tomatoes", "grape tomatoes", "roma tomatoes", "tamatar", "tomate", "tomates"] },
  { id: "peppers",       name: "Bell peppers",    emoji: "🫑", days: 7,  keep: "fridge",  cat: "veg",      keys: ["pepper", "peppers", "bell pepper", "bell peppers", "capsicum", "capsicums", "shimla mirch", "sweet pepper", "sweet peppers"] },
  { id: "zucchini",      name: "Zucchini",        emoji: "🥒", days: 5,  keep: "fridge",  cat: "veg",      keys: ["zucchini", "courgette", "courgettes", "squash", "marrow", "tori", "turai"] },
  { id: "mushrooms",     name: "Mushrooms",       emoji: "🍄", days: 5,  keep: "fridge",  cat: "veg",      keys: ["mushroom", "mushrooms"] },
  { id: "green-beans",   name: "Green beans",     emoji: "🫛", days: 5,  keep: "fridge",  cat: "veg",      keys: ["green beans", "green bean", "string beans", "snap peas", "sugar snap", "mangetout", "french beans", "runner beans"] },
  { id: "asparagus",     name: "Asparagus",       emoji: "🌱", days: 3,  keep: "fridge",  cat: "veg",      keys: ["asparagus"] },
  { id: "corn",          name: "Corn on the cob", emoji: "🌽", days: 2,  keep: "fridge",  cat: "veg",      keys: ["corn", "sweet corn", "corn on the cob"] },
  { id: "eggplant",      name: "Eggplant",        emoji: "🍆", days: 5,  keep: "fridge",  cat: "veg",      keys: ["eggplant", "eggplants", "aubergine", "aubergines", "brinjal", "brinjals", "baingan", "baigan"] },
  { id: "okra",          name: "Okra",            emoji: "🫛", days: 3,  keep: "fridge",  cat: "veg",      keys: ["okra", "bhindi", "ladyfinger", "ladyfingers", "lady finger", "lady fingers"] },
  { id: "chillies",      name: "Green chillies",  emoji: "🌶️", days: 7, keep: "fridge",  cat: "herb",     keys: ["chilli", "chillies", "chili", "chilies", "chile", "green chilli", "hari mirch", "mirch", "jalapeno", "jalapenos"] },
  { id: "radish",        name: "Radish",          emoji: "🥕", days: 10, keep: "fridge",  cat: "root",     keys: ["radish", "radishes", "mooli", "daikon"] },
  { id: "beetroot",      name: "Beetroot",        emoji: "🍠", days: 14, keep: "fridge",  cat: "root",     keys: ["beetroot", "beets", "beet", "chukandar"] },
  { id: "avocado",       name: "Avocados",        emoji: "🥑", days: 4,  keep: "counter", cat: "veg",      keys: ["avocado", "avocados", "aguacate"] },
  { id: "green-onions",  name: "Green onions",    emoji: "🧅", days: 7,  keep: "fridge",  cat: "herb",     keys: ["green onion", "green onions", "scallion", "scallions", "spring onion", "spring onions", "hara pyaz"] },
  { id: "herbs",         name: "Fresh herbs",     emoji: "🌿", days: 7,  keep: "fridge",  cat: "herb",     keys: ["herbs", "cilantro", "coriander", "parsley", "basil", "mint", "dill", "dhania", "dhaniya", "pudina", "methi", "fenugreek", "curry leaves", "thyme", "rosemary"] },
  { id: "onions",        name: "Onions",          emoji: "🧅", days: 30, keep: "pantry",  cat: "root",     keys: ["onion", "onions", "red onion", "yellow onion", "shallots", "pyaz", "pyaaz", "kanda", "cebolla"] },
  { id: "potatoes",      name: "Potatoes",        emoji: "🥔", days: 21, keep: "pantry",  cat: "root",     keys: ["potato", "potatoes", "russet", "yukon", "aloo", "alu", "patata", "papa"] },
  { id: "sweet-potato",  name: "Sweet potatoes",  emoji: "🍠", days: 21, keep: "pantry",  cat: "root",     keys: ["sweet potato", "sweet potatoes", "yam", "yams"] },
  { id: "garlic",        name: "Garlic",          emoji: "🧄", days: 60, keep: "pantry",  cat: "root",     keys: ["garlic", "lehsun", "lahsun", "ajo"] },
  { id: "ginger",        name: "Ginger",          emoji: "🫚", days: 21, keep: "fridge",  cat: "root",     keys: ["ginger", "adrak"] },

  // Fruit
  { id: "strawberries",  name: "Strawberries",    emoji: "🍓", days: 3,  keep: "fridge",  cat: "berry",    keys: ["strawberry", "strawberries"] },
  { id: "blueberries",   name: "Blueberries",     emoji: "🫐", days: 7,  keep: "fridge",  cat: "berry",    keys: ["blueberry", "blueberries"] },
  { id: "raspberries",   name: "Raspberries",     emoji: "🍓", days: 2,  keep: "fridge",  cat: "berry",    keys: ["raspberry", "raspberries", "blackberry", "blackberries", "mixed berries"] },
  { id: "cherries",      name: "Cherries",        emoji: "🍒", days: 5,  keep: "fridge",  cat: "berry",    keys: ["cherry", "cherries"] },
  { id: "grapes",        name: "Grapes",          emoji: "🍇", days: 7,  keep: "fridge",  cat: "fruit",    keys: ["grape", "grapes"] },
  { id: "apples",        name: "Apples",          emoji: "🍎", days: 30, keep: "fridge",  cat: "fruit",    keys: ["apple", "apples", "gala", "fuji", "seb", "honeycrisp", "granny smith", "pink lady"] },
  { id: "bananas",       name: "Bananas",         emoji: "🍌", days: 5,  keep: "counter", cat: "fruit",    keys: ["banana", "bananas", "kela", "plantain", "plantains"] },
  { id: "oranges",       name: "Oranges",         emoji: "🍊", days: 21, keep: "fridge",  cat: "fruit",    keys: ["orange", "oranges", "clementine", "clementines", "mandarin", "mandarins", "satsuma", "satsumas"] },
  { id: "lemons",        name: "Lemons",          emoji: "🍋", days: 21, keep: "fridge",  cat: "fruit",    keys: ["lemon", "lemons", "nimbu", "limon"] },
  { id: "limes",         name: "Limes",           emoji: "🍋", days: 21, keep: "fridge",  cat: "fruit",    keys: ["lime", "limes"] },
  { id: "pears",         name: "Pears",           emoji: "🍐", days: 5,  keep: "fridge",  cat: "fruit",    keys: ["pear", "pears"] },
  { id: "peaches",       name: "Peaches",         emoji: "🍑", days: 4,  keep: "fridge",  cat: "fruit",    keys: ["peach", "peaches", "nectarine", "nectarines", "plum", "plums"] },
  { id: "melon",         name: "Melon",           emoji: "🍈", days: 7,  keep: "fridge",  cat: "fruit",    keys: ["melon", "cantaloupe", "honeydew"] },
  { id: "watermelon",    name: "Watermelon",      emoji: "🍉", days: 7,  keep: "fridge",  cat: "fruit",    keys: ["watermelon"] },
  { id: "pineapple",     name: "Pineapple",       emoji: "🍍", days: 4,  keep: "counter", cat: "fruit",    keys: ["pineapple"] },
  { id: "mango",         name: "Mangoes",         emoji: "🥭", days: 5,  keep: "counter", cat: "fruit",    keys: ["mango", "mangoes", "mangos", "aam"] },
  { id: "kiwi",          name: "Kiwis",           emoji: "🥝", days: 7,  keep: "fridge",  cat: "fruit",    keys: ["kiwi", "kiwis", "kiwifruit"] },

  // Bread, ready food and the rest
  { id: "bread",         name: "Bread",           emoji: "🍞", days: 5,  keep: "pantry",  cat: "bread",    keys: ["bread", "loaf", "sourdough", "double roti", "baguette", "rolls", "buns", "brioche"] },
  { id: "bagels",        name: "Bagels",          emoji: "🥯", days: 5,  keep: "pantry",  cat: "bread",    keys: ["bagel", "bagels", "english muffins", "crumpets"] },
  { id: "tortillas",     name: "Tortillas",             emoji: "🫓", days: 14, keep: "fridge",  cat: "tortilla", keys: ["tortilla", "tortillas", "wraps", "flour tortillas", "corn tortillas", "pita", "naan", "roti", "chapati", "chapatti", "paratha", "flatbread", "flatbreads"] },
  { id: "cooked-rice",   name: "Cooked rice",     emoji: "🍚", days: 4,  keep: "fridge",  cat: "grain",    keys: ["cooked rice", "leftover rice", "microwave rice"] },
  { id: "fresh-pasta",   name: "Fresh pasta",     emoji: "🍝", days: 3,  keep: "fridge",  cat: "grain",    keys: ["fresh pasta", "ravioli", "tortellini", "gnocchi"] },
  { id: "hummus",        name: "Hummus",          emoji: "🥙", days: 7,  keep: "fridge",  cat: "dip",      keys: ["hummus", "houmous", "tzatziki"] },
  { id: "salsa",         name: "Salsa",           emoji: "🌶️", days: 7, keep: "fridge",  cat: "dip",      keys: ["salsa", "guacamole", "pico de gallo"] },
  { id: "pasta-sauce",   name: "Pasta sauce",     emoji: "🥫", days: 5,  keep: "fridge",  cat: "sauce",    keys: ["pasta sauce", "marinara", "tomato sauce", "pesto"] },
  { id: "juice",         name: "Juice",           emoji: "🧃", days: 7,  keep: "fridge",  cat: "drink",    keys: ["juice", "orange juice", "apple juice", "oj"] },
  { id: "deli-salad",    name: "Deli salad",      emoji: "🥗", days: 4,  keep: "fridge",  cat: "other",    keys: ["potato salad", "pasta salad", "coleslaw", "egg salad"] },
  { id: "pizza",         name: "Pizza",           emoji: "🍕", days: 3,  keep: "fridge",  cat: "other",    keys: ["pizza", "fresh pizza"] },
  { id: "soup",          name: "Fresh soup",      emoji: "🍲", days: 3,  keep: "fridge",  cat: "other",    keys: ["soup", "fresh soup"] },
  { id: "leftovers",     name: "Leftovers",       emoji: "🍲", days: 3,  keep: "fridge",  cat: "other",    keys: ["leftovers", "leftover", "takeaway", "takeout"] },
];

const FOOD_BY_ID = Object.fromEntries(FOODS.map(f => [f.id, f]));
