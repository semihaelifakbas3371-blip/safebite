// Base address of the Open Food Facts product API
const BASE_URL = "https://world.openfoodfacts.org/api/v2/product";

// Asks Open Food Facts for one product by its barcode.
// Returns a product object, or null if it is not found.
export async function fetchProductFromApi(barcode) {
  // Build the web address with the barcode inside it
  const url = BASE_URL + "/" + barcode + ".json";

  // Ask the internet for the product and wait for the answer
  const response = await fetch(url);

  // Turn the answer into a JavaScript object
  const data = await response.json();

  // status 1 means "found", anything else means "not found"
  if (data.status !== 1) {
    return null;
  }

  // Put the product information in one box and return it
  const product = {
    barcode: barcode,
    name: data.product.product_name || "Unknown product",
    ingredients: data.product.ingredients_text || "",
    source: "api",
  };

  return product;
}