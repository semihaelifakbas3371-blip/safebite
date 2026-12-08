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
    <div className="page">
      <h1>My Profile</h1>
      <p className="subtitle">
        What are you sensitive to? We'll check products based on your choices.
      </p>

      <section className="card">
        <h2>🥛 Allergies & intolerances</h2>
        {ALLERGEN_OPTIONS.map((name) => (
          <label key={name} className="option">
            <input
              type="checkbox"
              checked={profile.allergens.includes(name)}
              onChange={() => toggleAllergen(name)}
            />
            {name}
          </label>
        ))}
      </section>

      <section className="card">
        <h2>🕌 Religious preferences</h2>
        <label className="option">
          <input
            type="checkbox"
            checked={profile.halal}
            onChange={toggleHalal}
          />
          Halal products only
        </label>
      </section>

      <section className="card">
        <h2>✏️ Other ingredients</h2>
        <p className="hint">Is there an ingredient you avoid that isn't listed?</p>

        <div className="add-row">
          <input
            type="text"
            placeholder="e.g. palm oil"
            value={newItem}
            onChange={(e) => setNewItem(e.target.value)}
          />
          <button onClick={addCustomItem}>Add</button>
        </div>

        <ul className="tag-list">
          {profile.customItems.map((item) => (
            <li key={item} className="tag">
              {item}
              <button onClick={() => removeCustomItem(item)}>✕</button>
            </li>
          ))}
        </ul>
      </section>

      <button className="save-button" onClick={saveProfile}>
        Save Profile
      </button>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default ProfilePage;