// parse.js — turns a pasted receipt (or a typed list) into food.
//
// How it works, step by step:
//   1. Split the text into lines.
//   2. Throw away lines that are clearly not items: totals, tax, card payments, dates...
//   3. Clean each line: remove prices, sizes ("32OZ", "1.6LB"), codes and tax letters,
//      and expand receipt short-forms ("CHKN BRST" -> "chicken breast").
//   4. Look for the best matching food in FOODS. Longer matches win.

// Short-forms that shops print on receipts. An empty string means "ignore this word".
const SHORT_FORMS = {
  chkn: "chicken", chk: "chicken", brst: "breast", bnls: "", sknls: "", thgh: "thigh",
  grnd: "ground", gr: "ground", bf: "beef", mlk: "milk", ygrt: "yogurt", yog: "yogurt",
  chs: "cheese", ched: "cheddar", chdr: "cheddar", shrp: "", shrd: "shredded", mozz: "mozzarella",
  brd: "bread", strwb: "strawberries", strawb: "strawberries", stwb: "strawberries",
  blubry: "blueberries", bluebry: "blueberries", rasp: "raspberries",
  bnna: "bananas", bnns: "bananas", ban: "bananas", lttc: "lettuce", rom: "romaine",
  spnch: "spinach", brcli: "broccoli", brocc: "broccoli", tom: "tomatoes", toms: "tomatoes",
  pot: "potatoes", pots: "potatoes", onn: "onions", grn: "green", pep: "pepper", pepr: "pepper",
  mush: "mushrooms", mshrm: "mushrooms", mshrms: "mushrooms", cuc: "cucumber", cuke: "cucumber",
  avo: "avocado", avoc: "avocado", crt: "carrots", crts: "carrots", clry: "celery",
  sal: "salmon", slmn: "salmon", shrmp: "shrimp", trky: "turkey", bcn: "bacon", saus: "sausage",
  crm: "cream", btr: "butter", hmmus: "hummus", ojuice: "orange juice", grps: "grapes",
  // words that never help: brands, sizes, adjectives
  org: "", orgnc: "", organic: "", gv: "", ks: "", pc: "", lg: "", xl: "", med: "", sm: "",
  fresh: "", wht: "", slcd: "", sliced: "", lb: "", lbs: "", oz: "", ct: "", pk: "", ea: "",
  gal: "", qt: "", pint: "", bag: "", box: "", pack: "", value: "", family: "", size: "",
  van: "", vanilla: "", orig: "", original: "", plain: "", reg: "", lite: "", low: "", fat: "",
};

// Lines containing these are not things to keep in the fridge.
const NOT_FOOD = [
  "chips", "crisps", "cereal", "soda", "cola", "cookies", "crackers", "candy", "detergent",
  "soap", "paper", "towels", "tissue", "tissues", "foil", "plastic", "shampoo", "toothpaste",
  "batteries", "bleach", "peanut butter", "frozen", "frz", "canned", "dried", "chocolate bar",
  "dog food", "cat food", "trash bags", "napkins", "sponges",
];

// Lines with these words are part of the receipt, not food.
const RECEIPT_WORDS = /\b(sub ?total|total|tax|vat|balance|change|cash|visa|mastercard|amex|debit|credit|card|tender|payment|paid|thank|thanks|receipt|cashier|register|tel|phone|www|savings|saved|coupon|discount|points|member|rewards|items? sold|approved|auth|invoice|welcome|loyalty)\b/i;

const PRICE = /\d+[.,]\d{2}\b/;

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Turn "CHKN BRST BNLS 1.6LB   7.84 F" into "chicken breast"
function cleanLine(raw) {
  let s = raw.toLowerCase().replace(/&/g, " and ");
  s = s.replace(/\$?\d+[.,]\d{2}\b/g, " ");                                  // prices
  s = s.replace(/\b\d+(\.\d+)?\s*(oz|lb|lbs|ct|pk|pack|g|kg|ml|l|gal|ea|dz|fl)\b/g, " "); // sizes
  s = s.replace(/\/\s*(lb|kg|ea)\b/g, " ");                                  // "/lb"
  s = s.replace(/\d+\s*%/g, " ");                                            // "2%"
  s = s.replace(/[^a-z\s]/g, " ");                                           // digits, symbols
  return s.split(/\s+/)
    .map(w => (w in SHORT_FORMS ? SHORT_FORMS[w] : w))
    .filter(w => w.length > 1)
    .join(" ");
}

// Find the best food for a cleaned line. Returns a food id or null.
function matchFood(text) {
  if (!text) return null;
  const padded = " " + text + " ";
  if (NOT_FOOD.some(w => padded.includes(" " + w + " "))) return null;

  let best = null;
  let bestScore = 0;
  for (const food of FOODS) {
    for (const key of food.keys) {
      // whole words only, allowing a plural "s" or "es"
      const re = new RegExp("\\b" + escapeRegex(key) + "(s|es)?\\b");
      if (re.test(text) && key.length > bestScore) {
        best = food.id;
        bestScore = key.length;
      }
    }
  }
  if (best) return best;

  // Second try: receipts cut words short ("STRAWB", "BLUEB"). Match the start of a word.
  for (const word of text.split(" ")) {
    if (word.length < 4) continue;
    for (const food of FOODS) {
      for (const key of food.keys) {
        if (!key.includes(" ") && key.startsWith(word) && word.length > bestScore) {
          best = food.id;
          bestScore = word.length;
        }
      }
    }
  }
  return best;
}

// The price on a line: the LAST money amount, so "2 @ 0.99   1.98" gives 1.98.
function priceOf(raw) {
  const all = raw.match(/\d+[.,]\d{2}\b/g);
  return all ? Number(all[all.length - 1].replace(",", ".")) : null;
}

// Main function. Returns a list of { raw, foodId, price } for the review step.
function readGroceries(text) {
  const lines = text.split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  // If any line has a price, treat it as a receipt; otherwise it's a typed list.
  const isReceipt = lines.some(l => PRICE.test(l));
  const parts = isReceipt ? lines : lines.flatMap(l => l.split(",")).map(l => l.trim()).filter(Boolean);

  const found = [];
  for (const raw of parts) {
    if (RECEIPT_WORDS.test(raw)) continue;              // totals, payment, thank you...
    if (/\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}/.test(raw)) continue; // dates
    const text = /[a-z]/i.test(raw) ? cleanLine(raw) : "";
    if (!text) {
      // A line like "2 @ 0.99   1.98" or "3.04 lb @ 0.59/lb   1.79" belongs to the item above it.
      const last = found[found.length - 1];
      if (last && last.price == null && PRICE.test(raw)) last.price = priceOf(raw);
      continue;
    }
    const foodId = matchFood(text);
    // On a receipt, lines without a price and without a match are headers or addresses.
    if (isReceipt && !foodId && !PRICE.test(raw)) continue;
    found.push({ raw, foodId, price: priceOf(raw) });
  }
  return found;
}
