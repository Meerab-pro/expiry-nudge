# 🥕 Expiry Nudge

**Eat it before it goes off.** Paste your grocery receipt and Expiry Nudge tells you what's in your fridge, how many days each food has left, what to cook tonight with the food that's about to go bad, and how much money you saved by eating it.

## The problem

If you shop once a week, it's easy to forget what's in the fridge. Spinach goes slimy at the back, the chicken passes its date, and food (and money) gets thrown away.

## What it does

- **Paste a receipt or type a list.** It ignores totals, tax and card lines, and finds the food. It reads receipt short forms like `CHKN BRST BNLS` (chicken breast) or `MSHRM WHT SLCD` (mushrooms).
- **Keeps the price of each item.** Even when the price is on the next line (`2 @ 0.99   1.98`) or it's a weighed item (`3.04 lb @ 0.59/lb   1.79`). If a food has no price, you can type one in (optional).
- **Understands food names from around the world.** For example *dahi* (yogurt), *paneer*, *keema* (mince), *dhania* (coriander), *aloo*, *palak*, *bhindi*, *brinjal* / *aubergine* / *eggplant*, *courgette* / *zucchini* and *capsicum*.
- **Knows how long food lasts.** A built-in list of 87 common foods with how many days each stays good, based on the USDA FoodKeeper guide. If it can't tell what a line is, you pick the food from a dropdown.
- **Sorted by days left.** Red (today or tomorrow), amber (2–3 days) and green (4+ days), always with words like "2 days left", not only colours.
- **Use tonight.** The 3 foods going off soonest, plus the recipe that uses the most of them, for example "Uses your chicken, spinach". There are 16 recipes, including fruit ones like fruit salad, smoothies, banana pancakes and fruit crumble. Tap "Another idea" for a different one.
- **Used or Thrown away, and money.** Mark each food when it's gone, with an Undo. The top line keeps score: *"This month: 14 used, 2 thrown away · You saved $18.40 · Wasted $3.20"*.
- **Calendar reminders.** "Remind me" on any food, or "Remind me about all", downloads a calendar file (.ics). Open it and you get an event at 9:00 am the day before the food goes off: *"Use your spinach today"*. It's made for Google Calendar and Apple Calendar.
- **Private.** Everything is saved in your own browser (localStorage). No account, no server, nothing sent anywhere.
- **Try it in one click.** Three example receipts are built in.

## How to run it

It's plain HTML, CSS and JavaScript, so there's nothing to install.

- **Quickest:** double-click `index.html`.
- **Or with a local server:** `python3 -m http.server 8000` in this folder, then open http://localhost:8000.

### Tests

Open **[tests/test.html](tests/test.html)** (or http://localhost:8000/tests/test.html). It runs 16 checks and shows **"16/16 passed"**:

- 14 receipts and lists in different layouts: short forms, quantity lines, weighed items, prices with `$`, `£` and commas, totals, non-food items, store headers and dates, and South Asian and UK food names.
- 2 checks that the calendar file follows the rules (CRLF line endings, lines no longer than 75 bytes, escaped commas).

### Adding reminders to your calendar

- **Apple Calendar (Mac or iPhone):** open the downloaded `.ics` file and tap **Add**.
- **Google Calendar:** on a computer, go to **Settings → Import & export → Import**, choose the file, then click **Import**. On Android, open the file and pick Google Calendar.

### Put it online with GitHub Pages

1. Create a new public repository on GitHub and push this folder to it.
2. In the repository, go to **Settings → Pages**.
3. Under **Build and deployment**, set Source to **Deploy from a branch**, Branch to **main**, folder **/ (root)**, then click **Save**.
4. After a minute, it's live at `https://YOUR-USERNAME.github.io/REPO-NAME/`.

## How it works

| File | What it does |
|---|---|
| `index.html` | The page: header, add box, Use tonight card, food list, footer |
| `css/styles.css` | The look: clean white design, big bold headings, rounded cards, one blue accent, phone layout first, big buttons (44px) |
| `js/reveal.js` | Fades each section in gently as you scroll to it |
| `js/foods.js` | The 87 foods: name, emoji, days it lasts, where to keep it, and the words to look for (including names from other languages) |
| `js/parse.js` | Reads a receipt: drops totals, finds prices, expands short forms, matches each line to a food |
| `js/recipes.js` | 16 simple recipes, each tagged with the foods it can use |
| `js/ics.js` | Makes the calendar reminder file |
| `js/examples.js` | The 3 example receipts |
| `js/app.js` | Saving, drawing the list, the Use tonight card, money totals, buttons and Undo |
| `tests/test.html` | The test page |

**Reading a receipt:** each line is cleaned: sizes like `32OZ`, codes and tax letters are removed, and short forms are expanded. Then the reader looks for the longest matching food word. Longest wins, so "cream cheese" beats "cheese" and "hari mirch" (green chilli) beats "mirch". The last money amount on a line is its price. A line that is only a quantity or a weight gives its price to the item above it. Non-fridge items like chips or detergent are skipped.

**Picking a recipe:** a recipe gets 10 points for every one of the 3 soonest foods it can use, so a recipe that uses more of them always wins. To break ties, the food going off first adds 3, the next 2 and the next 1.

**Reminders:** a `.ics` file is plain text that every calendar app understands (the format is called RFC 5545). Each line ends with CRLF, long lines are folded at 75 bytes, and commas and semicolons are escaped. Without these, Google or Apple can reject the file. Foods going off on the same day share one reminder.

## Built with

- Plain HTML, CSS and JavaScript. No frameworks, no libraries, no backend.
- Food storage times adapted from the **[USDA FoodKeeper](https://www.foodsafety.gov/keep-food-safe/foodkeeper-app)** guide, rounded to the shorter, safer end.
- **Built with [Claude Code](https://claude.com/claude-code)**, Anthropic's AI coding assistant. I came up with the idea, the features and how it should look and feel, and Claude Code helped write and test the code. I tested it, chose what to keep, and can explain how every part works.

The app itself has no AI in it. Everything runs in your browser.

## Devpost description

**Expiry Nudge: eat it before it goes off.**

Families who shop once a week forget what's in the fridge, and food goes bad before anyone remembers it. Expiry Nudge fixes that in about ten seconds. Paste your grocery receipt, or type a quick list, and it finds every food and its price. It skips totals and things like paper towels, and it understands receipt short forms like "CHKN BRST BNLS" and food names from around the world, like *dahi*, *keema* and *brinjal*.

Each food is matched to a built-in list of 87 common foods with how long they last, based on the USDA FoodKeeper guide. Your fridge is shown sorted by days left in red, amber and green. At the top, a **Use tonight** card picks the three foods going off soonest and the recipe that uses the most of them. One tap adds a calendar reminder: "Use your spinach today", at 9 am the day before it goes off.

When food is gone, tap **Used** or **Thrown away**, and the app keeps score: "This month: 14 used, 2 thrown away · You saved $18.40 · Wasted $3.20". Seeing real money saved is the nudge.

It's private by design: no account, no server, and everything stays in your browser. It works well on a phone, and judges can try it in one click with three example receipts.

**Built with:** HTML, CSS, JavaScript, USDA FoodKeeper data, and Claude Code.
