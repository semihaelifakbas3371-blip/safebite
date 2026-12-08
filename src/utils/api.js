// Base address of the Open Food Facts product API.
// Reading product data does not need an API key.
const BASE_URL = "https://world.openfoodfacts.org/api/v2/product";

// Asks Open Food Facts for one product by its barcode.
// Returns a Product object, or null if the product is not in the database.
// Throws an Error with a short code ("OFFLINE" or "SERVER_ERROR") if something goes wrong.
export async function fetchProductFromApi(barcode) {
  // Remove extra spaces from the start and end of the barcode
  const cleanBarcode = barcode.trim();

  // Ask only for the two fields we need, so the response is smaller
  const url = `${BASE_URL}/${cleanBarcode}.json?fields=product_name,ingredients_text`;

  // Send the request. If there is no internet, fetch throws an error,
  // so we catch it and throw our own short message instead.
  let response;
  try {
    response = await fetch(url);
  } catch (error) {
    throw new Error("OFFLINE");
  }

  // The server answered, but with an error (for example 500)
  if (!response.ok) {
    throw new Error("SERVER_ERROR");
  }

  // Convert the response text into a JavaScript object
  const data = await response.json();

  // status 0 means "product not found in the database"
  if (data.status !== 1) {
    return null;
  }

  // Build a Product object in the shared format used by the whole team
  const product = {
    barcode: cleanBarcode,
    name: data.product.product_name || "Unknown product",
    ingredients: data.product.ingredients_text || "",
    source: "api",
  };

  return product;
}