import { useState } from "react";

// List of allergens the user can choose from
const ALLERGEN_OPTIONS = [
  "Lactose",
  "Gluten",
  "Peanuts",
  "Eggs",
  "Soy",
  "Sesame",
  "Fish",
  "Shellfish",
];

// Reads the saved profile from localStorage when the page opens
function loadProfile() {
  const saved = localStorage.getItem("profile");

  if (saved) {
    return JSON.parse(saved);
  }

  // If nothing is saved yet, start with an empty profile
  return { allergens: [], halal: false, customItems: [] };
}

function ProfilePage() {
  const [profile, setProfile] = useState(loadProfile);
  const [newItem, setNewItem] = useState("");
  const [message, setMessage] = useState("");

  // When an allergen checkbox is clicked: remove it if selected, add it if not
  function toggleAllergen(name) {
    let newList;

    if (profile.allergens.includes(name)) {
      newList = profile.allergens.filter((item) => item !== name);
    } else {
      newList = [...profile.allergens, name];
    }

    setProfile({ ...profile, allergens: newList });
    setMessage("");
  }

  // When the halal checkbox is clicked: switch between true and false
  function toggleHalal() {
    setProfile({ ...profile, halal: !profile.halal });
    setMessage("");
  }

  // Adds the text from the input box to the custom items list
  function addCustomItem() {
    const text = newItem.trim().toLowerCase();

    // Don't add it if it's empty or already in the list
    if (text === "" || profile.customItems.includes(text)) {
      return;
    }

    setProfile({ ...profile, customItems: [...profile.customItems, text] });
    setNewItem("");
    setMessage("");
  }

  // Removes a custom item from the list
  function removeCustomItem(name) {
    const newList = profile.customItems.filter((item) => item !== name);
    setProfile({ ...profile, customItems: newList });
    setMessage("");
  }

  // Saves the profile to localStorage
  function saveProfile() {
    localStorage.setItem("profile", JSON.stringify(profile));
    setMessage("Your profile has been saved ✅");
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-2">My Profile</h1>
      <p className="text-gray-500 mb-6 leading-relaxed">
        What are you sensitive to? We'll check products based on your choices.
      </p>

      <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h2 className="text-lg font-semibold mb-3">🥛 Allergies & intolerances</h2>
        {ALLERGEN_OPTIONS.map((name) => (
          <label key={name} className="flex items-center gap-3 py-2 cursor-pointer">
            <input
              type="checkbox"
              className="w-5 h-5 accent-brand-dark"
              checked={profile.allergens.includes(name)}
              onChange={() => toggleAllergen(name)}
            />
            {name}
          </label>
        ))}
      </section>

      <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h2 className="text-lg font-semibold mb-3">🕌 Religious preferences</h2>
        <label className="flex items-center gap-3 py-2 cursor-pointer">
          <input
            type="checkbox"
            className="w-5 h-5 accent-brand-dark"
            checked={profile.halal}
            onChange={toggleHalal}
          />
          Halal products only
        </label>
      </section>

      <section className="bg-white rounded-2xl p-5 mb-6 shadow-sm">
        <h2 className="text-lg font-semibold mb-1">✏️ Other ingredients</h2>
        <p className="text-sm text-gray-400 mb-3">
          Is there an ingredient you avoid that isn't listed?
        </p>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. palm oil"
            className="flex-1 px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-brand-dark"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
          />
          <button
            className="px-4 py-2.5 rounded-xl bg-brand-dark text-white cursor-pointer hover:bg-brand-darker"
            onClick={addCustomItem}
          >
            Add
          </button>
        </div>

        <ul className="flex flex-wrap gap-2 mt-3">
          {profile.customItems.map((item) => (
            <li
              key={item}
              className="flex items-center gap-1.5 bg-brand-light text-brand-dark px-3 py-1.5 rounded-full text-sm"
            >
              {item}
              <button
                className="text-xs cursor-pointer"
                onClick={() => removeCustomItem(item)}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </section>

      <button
        className="w-full py-3.5 rounded-2xl bg-brand-dark text-white text-lg font-bold cursor-pointer hover:bg-brand-darker"
        onClick={saveProfile}
      >
        Save Profile
      </button>

      {message && <p className="text-center mt-3 text-brand-dark">{message}</p>}
    </div>
  );
}

export default ProfilePage;