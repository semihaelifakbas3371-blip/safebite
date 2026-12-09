import checkProduct from "./checkProduct.js";

// A sample profile: lactose and gluten allergy, halal, no palm oil
const profile = {
  allergens: ["Lactose", "Gluten"],
  halal: true,
  customItems: ["palm oil"],
};

// Test 1: English label with milk and palm oil
const chocolate = {
  barcode: "111",
  name: "Milk Chocolate",
  ingredients: "Sugar, cocoa butter, MILK powder, palm oil, emulsifier (soy lecithin)",
  source: "api",
};

// Test 2: Turkish label with gelatin (not halal), written in CAPITAL letters
const gummyBears = {
  barcode: "222",
  name: "Gummy Bears",
  ingredients: "Glukoz şurubu, şeker, JELATİN, renklendirici (E120)",
  source: "user",
};

// Test 3: a safe product
const water = {
  barcode: "333",
  name: "Mineral Water",
  ingredients: "Natural mineral water",
  source: "api",
};

// Test 4: a product with no ingredient information
const mystery = {
  barcode: "444",
  name: "Unknown Snack",
  ingredients: "",
  source: "api",
};

console.log("Test 1 - Milk Chocolate:", checkProduct(chocolate, profile));
console.log("Test 2 - Gummy Bears:", checkProduct(gummyBears, profile));
console.log("Test 3 - Mineral Water:", checkProduct(water, profile));
console.log("Test 4 - Unknown Snack:", checkProduct(mystery, profile));