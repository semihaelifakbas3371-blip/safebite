// Words to look for in the ingredients for each allergen.
// Each list has English, Turkish and Bosnian words,
// because product labels can be in any of these languages.
const ALLERGEN_KEYWORDS = {
  Lactose: [
    "milk", "lactose", "whey", "cream", "cheese", "yogurt", "casein",
    "süt", "laktoz", "peynir", "tereyağ", "krema", "yoğurt", "kazein",
    "mlijek", "mliječ", "laktoz", "sirutk", "maslac", "pavlak", "vrhnj",
  ],
  Gluten: [
    "gluten", "wheat", "barley", "rye", "oats", "spelt",
    "buğday", "arpa", "çavdar", "yulaf",
    "pšenic", "ječm", "raž", "zob",
  ],
  Peanuts: [
    "peanut", "groundnut",
    "yer fıstığı", "fıstık",
    "kikiriki",
  ],
  Eggs: [
    "egg", "albumin",
    "yumurta",
    "jaje", "jaja",
  ],
  Soy: [
    "soy", "soja",
  ],
  Sesame: [
    "sesame", "tahini",
    "susam", "tahin",
    "sezam",
  ],
  Fish: [
    "fish", "anchovy", "tuna", "salmon",
    "balık", "hamsi", "somon",
    "riba", "tunjevin", "losos",
  ],
  Shellfish: [
    "shellfish", "shrimp", "prawn", "crab", "lobster",
    "karides", "yengeç", "ıstakoz",
    "škamp", "kozic", "jastog",
  ],
};

// Ingredients that are not halal (or usually not halal).
const HALAL_KEYWORDS = [
  "gelatin", "gelatine", "jelatin", "želatin",
  "pork", "lard", "bacon",
  "domuz",
  "svinj",
  "alcohol", "alkol",
  "wine", "şarap", "vino",
  "carmine", "karmin",
  "e120", "e 120",
  "e441", "e 441",
  "e542", "e 542",
  "e904", "e 904",
];

// Makes text easy to compare:
// - all letters become lowercase ("MILK" -> "milk")
// - Turkish "ı" becomes "i", so "BALIK" and "balık" both become "balik"
// - removes the invisible dot that JavaScript adds when it lowercases "İ"
function normalizeText(text) {
  return text
    .toLowerCase()
    .replaceAll("ı", "i")
    .replaceAll("\u0307", "");
}

// Looks for the words of a list inside the text.
// Returns the first word it finds, or null if none of them are in the text.
function findWord(text, words) {
  for (const word of words) {
    if (text.includes(normalizeText(word))) {
      return word;
    }
  }
  return null;
}

// Compares a product's ingredients with the user's profile.
// Returns { isSafe: true/false, problems: [ { reason, word } ] }
function checkProduct(product, profile) {
  const problems = [];

  // If we don't know the ingredients, we can't say the product is safe
  if (!product || !product.ingredients) {
    problems.push({ reason: "No ingredient information", word: "" });
    return { isSafe: false, problems: problems };
  }

  // If the user hasn't created a profile yet, use an empty one
  if (!profile) {
    profile = { allergens: [], halal: false, customItems: [] };
  }

  const text = normalizeText(product.ingredients);

  // 1. Check each allergen the user selected
  for (const allergen of profile.allergens) {
    const keywords = ALLERGEN_KEYWORDS[allergen];

    if (keywords) {
      const foundWord = findWord(text, keywords);

      if (foundWord) {
        problems.push({ reason: allergen, word: foundWord });
      }
    }
  }

  // 2. Check halal, only if the user wants halal products
  if (profile.halal) {
    const foundWord = findWord(text, HALAL_KEYWORDS);

    if (foundWord) {
      problems.push({ reason: "Not halal", word: foundWord });
    }
  }

  // 3. Check the custom ingredients the user added
  for (const item of profile.customItems) {
    if (text.includes(normalizeText(item))) {
      problems.push({ reason: "Your custom ingredient", word: item });
    }
  }

  // The product is safe only if we found no problems
  return { isSafe: problems.length === 0, problems: problems };
}

export default checkProduct;