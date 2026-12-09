const PROFILE_KEY = "safebite_profile";
const PRODUCTS_KEY = "safebite_products";

const DEFAULT_PROFILE = { allergies: [], halal: false, custom: "" };

// ---- PROFİL (Kişi 1 kullanır) ----
export function getProfile() {
  try {
    const data = localStorage.getItem(PROFILE_KEY);
    return data ? JSON.parse(data) : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
}

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

// ---- ÜRÜNLER (Kişi 2 ve sen kullanır) ----
export function getAllProducts() {
  try {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : {};
  } catch {
    return {};
  }
}

export function getProduct(barcode) {
  return getAllProducts()[barcode] || null;
}

export function saveProduct(product) {
  // product = { barcode, name, ingredients }
  const all = getAllProducts();
  all[product.barcode] = product;
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(all));
}