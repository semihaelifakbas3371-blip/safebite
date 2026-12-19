// The avatar drawings are not on GitHub (they belong to the artist rono_koko),
// so we load them only if they exist in src/assets/avatars on this computer.
const images = import.meta.glob("../assets/avatars/*.jpg", { eager: true, import: "default" });

// Returns the picture with this name, or undefined if the file is not there
function getImage(name) {
  return images["../assets/avatars/" + name + ".jpg"];
}

// All profile pictures the user can choose from
// "image" ones are drawings, "emoji" ones are simple colored circles
const ALL_AVATARS = [
  { id: "cheesecake", image: getImage("avatar-cheesecake") },
  { id: "cherry", image: getImage("avatar-cherry") },
  { id: "croissant", image: getImage("avatar-croissant") },
  { id: "pizza", image: getImage("avatar-pizza") },
  { id: "headphones", image: getImage("avatar-headphones") },
  { id: "star", emoji: "⭐", color: "bg-brand-light" },
  { id: "strawberry", emoji: "🍓", color: "bg-brand" },
  { id: "moon", emoji: "🌙", color: "bg-brand-dark" },
];

// Keeps only the avatars we can show (emoji ones, or drawings whose file exists)
export const AVATARS = ALL_AVATARS.filter((avatar) => avatar.emoji || avatar.image);

// List of allergens the user can choose from
export const ALLERGEN_OPTIONS = [
  "Lactose",
  "Gluten",
  "Peanuts",
  "Eggs",
  "Soy",
  "Sesame",
  "Fish",
  "Shellfish",
];

// Who the extra profiles can be for
export const RELATION_OPTIONS = ["My child", "My family", "My friend", "Other"];
