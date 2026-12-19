const PROFILES_KEY = "safebite_profiles";
const ACTIVE_PROFILE_KEY = "safebite_active_profile";
const PRODUCTS_KEY = "safebite_products";

// ---- PROFİL (Kişi 1 kullanır) ----

// Returns the list of all saved profiles
export function getProfiles() {
  try {
    const data = localStorage.getItem(PROFILES_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

// Saves the whole list of profiles
export function saveProfiles(profiles) {
  localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
}

// Returns true if at least one profile was created
export function hasProfile() {
  return getProfiles().length > 0;
}

// Remembers which profile is selected right now
export function setActiveProfileId(id) {
  localStorage.setItem(ACTIVE_PROFILE_KEY, id);
}

// Returns the selected profile (or null if there is no profile yet)
// checkProduct(product, getProfile()) can use this directly
export function getProfile() {
  const profiles = getProfiles();

  if (profiles.length === 0) {
    return null;
  }

  const activeId = localStorage.getItem(ACTIVE_PROFILE_KEY);
  const found = profiles.find((profile) => profile.id === activeId);

  if (found) {
    return found;
  }
  return profiles[0];
}

// Adds a new profile, or updates it if it already exists
export function saveProfile(profile) {
  const profiles = getProfiles();
  const index = profiles.findIndex((item) => item.id === profile.id);

  if (index === -1) {
    profiles.push(profile);
  } else {
    profiles[index] = profile;
  }

  saveProfiles(profiles);
}

// Deletes a profile
export function deleteProfile(id) {
  const profiles = getProfiles().filter((profile) => profile.id !== id);
  saveProfiles(profiles);

  // If the deleted profile was selected, select the first one instead
  if (localStorage.getItem(ACTIVE_PROFILE_KEY) === id && profiles.length > 0) {
    setActiveProfileId(profiles[0].id);
  }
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
