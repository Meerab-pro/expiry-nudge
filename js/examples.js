// examples.js — three made-up receipts so judges can try the app in one click.
// `daysAgo` sets the shopping date in the past, so the list shows red, amber and green.

const EXAMPLES = [
  {
    label: "🛒 Weekly shop",
    daysAgo: 2,
    text: `FRESHWAY MARKET #0412
123 HARBOR RD
12/20/2026  10:42 AM
--------------------------------
ORG BANANAS 2.1 LB        1.37
STRAWBERRIES 1LB          3.99
2% MILK 1 GAL             3.49 F
GREEK YOGURT VAN 32OZ     5.29 F
LG EGGS 12CT              3.19 F
CHKN BRST BNLS 1.6LB      7.84 F
BABY SPINACH 5OZ          2.99
BROCCOLI CROWNS           2.18
SHRP CHEDDAR 8OZ          3.49
WHOLE WHEAT BREAD         2.79
PAPER TOWELS 6PK          8.99 T
DISH SOAP                 2.49 T
--------------------------------
SUBTOTAL                 48.10
TAX                       0.92
TOTAL                    49.02
VISA ************4417    49.02
THANK YOU FOR SHOPPING!`,
  },
  {
    label: "🌮 Taco night list",
    daysAgo: 0,
    text: `avocados
cherry tomatoes
tortillas
salsa
ground beef
shredded cheese
lettuce
limes, sour cream`,
  },
  {
    label: "👨‍👩‍👧 Big family shop",
    daysAgo: 1,
    text: `GREENLEAF FOODS
STORE 88   CASHIER ANA
4011 BANANAS
  3.04 lb @ 0.59/lb       1.79
SALMON FILLET            11.98
GRND BEEF 80/20 1LB       6.49
MSHRM WHT SLCD 8OZ        2.29
RED BELL PEPPER           1.50
CUCUMBER
  2 @ 0.99                1.98
CARROTS 2LB               1.89
HUMMUS ORIG 10OZ          3.99
BLUEBERRIES 6OZ           2.50
APPLES GALA 3LB           4.49
ORANGE JUICE 52OZ         3.99
TORTILLA CHIPS            3.29
LAUNDRY DETERGENT        11.99
YOU SAVED                 2.10
SUBTOTAL                 58.17
TOTAL                    58.17
DEBIT                    58.17`,
  },
];
