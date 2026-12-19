import { useState } from "react";
import Avatar from "./Avatar";
import { AVATARS, ALLERGEN_OPTIONS, RELATION_OPTIONS } from "../utils/avatars";

// Wobbly round checkbox like the dots in our logo, filled with #3F7285 when checked
const CHECKBOX_CLASS =
  "appearance-none shrink-0 w-6 h-6 rounded-[58%_42%_55%_45%/45%_58%_42%_55%] border-2 border-brand cursor-pointer transition-all " +
  "checked:bg-brand-dark checked:border-brand-dark checked:shadow-[inset_0_0_0_3px_white]";

// Style for the section titles
const TITLE_CLASS = "font-funky text-2xl text-brand-dark";

// Style for the small grey text under the titles
const DESCRIPTION_CLASS = "font-funky text-gray-400 mb-2";

// The form inside the "Create profile" / "Edit profile" window
function ProfileForm({ startProfile, askRelation, buttonText, onSave }) {
  // Old profiles don't have these lists yet, so start them as empty lists
  const [profile, setProfile] = useState({
    intolerances: [],
    customIntolerances: [],
    ...startProfile,
  });
  const [newItem, setNewItem] = useState("");

  // "Other" is selected when the relation is not one of the ready options
  const isOther =
    profile.relation === "Other" ||
    (profile.relation !== "Me" && !RELATION_OPTIONS.includes(profile.relation));

  // Where the new custom ingredient goes: "never" (never eat) or "intolerance"
  const [newItemType, setNewItemType] = useState("never");
  const [showAvatars, setShowAvatars] = useState(false);
  const [error, setError] = useState("");

  // Changes one field of the profile (for example "name" or "avatar")
  function changeField(field, value) {
    setProfile({ ...profile, [field]: value });
    setError("");
  }

  // When an avatar is clicked: select it and close the list
  function chooseAvatar(id) {
    changeField("avatar", id);
    setShowAvatars(false);
  }

  // When a checkbox in "Allergies" or "Intolerances" is clicked.
  // listName is "allergens" or "intolerances".
  // An item can be in only one of the two lists.
  function toggleItem(listName, name) {
    const otherListName = listName === "allergens" ? "intolerances" : "allergens";
    let newList;

    if (profile[listName].includes(name)) {
      newList = profile[listName].filter((item) => item !== name);
    } else {
      newList = [...profile[listName], name];
    }

    const otherList = profile[otherListName].filter((item) => item !== name);

    setProfile({ ...profile, [listName]: newList, [otherListName]: otherList });
    setError("");
  }

  // Adds the text from the input box to "never eat" or "intolerance"
  function addCustomItem() {
    const text = newItem.trim().toLowerCase();
    const listName = newItemType === "never" ? "customItems" : "customIntolerances";

    // Don't add it if it's empty or already in one of the lists
    if (
      text === "" ||
      profile.customItems.includes(text) ||
      profile.customIntolerances.includes(text)
    ) {
      return;
    }

    changeField(listName, [...profile[listName], text]);
    setNewItem("");
  }

  // Removes a custom ingredient from both lists
  function removeCustomItem(name) {
    setProfile({
      ...profile,
      customItems: profile.customItems.filter((item) => item !== name),
      customIntolerances: profile.customIntolerances.filter((item) => item !== name),
    });
  }

  // Checks the name, then sends the profile to the Profile page
  function handleSave() {
    const name = profile.name.trim();
    let relation = profile.relation.trim();

    if (name === "") {
      setError("Please enter a name first ✏️");
      return;
    }

    // If "Other" was chosen but nothing was written, just save "Other"
    if (relation === "") {
      relation = "Other";
    }

    onSave({ ...profile, name: name, relation: relation });
  }

  return (
    <div>
      <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            className="relative shrink-0 cursor-pointer"
            onClick={() => setShowAvatars(!showAvatars)}
          >
            <Avatar avatarId={profile.avatar} size="lg" />
            <span className="absolute bottom-0 right-0 bg-brand-dark text-white text-xs w-7 h-7 rounded-full flex items-center justify-center shadow">
              ✏️
            </span>
          </button>

          <div className="flex-1">
            <label className="block text-sm text-gray-500 mb-1">Name</label>
            <input
              type="text"
              placeholder="e.g. Elif"
              className="w-full px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-brand-dark placeholder:font-funky placeholder:text-gray-400"
              value={profile.name}
              onChange={(e) => changeField("name", e.target.value)}
            />
          </div>
        </div>

        {showAvatars && (
          <div className="mt-5">
            <p className="text-sm text-gray-500 mb-3">Choose a picture</p>
            <div className="grid grid-cols-4 gap-3">
              {AVATARS.map((avatar) => (
                <button
                  key={avatar.id}
                  className={
                    "rounded-full cursor-pointer transition-all hover:scale-105 " +
                    (profile.avatar === avatar.id ? "ring-4 ring-brand-dark" : "")
                  }
                  onClick={() => chooseAvatar(avatar.id)}
                >
                  <Avatar avatarId={avatar.id} size="md" />
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">Illustrations: rono_koko (rednote)</p>
          </div>
        )}
      </section>

      {askRelation && (
        <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
          <h3 className={TITLE_CLASS + " mb-3"}>Who is this profile for?</h3>
          {RELATION_OPTIONS.map((relation) => (
            <label key={relation} className="flex items-center gap-3 py-2 cursor-pointer">
              <input
                type="radio"
                name="relation"
                className={CHECKBOX_CLASS}
                checked={relation === "Other" ? isOther : profile.relation === relation}
                onChange={() => changeField("relation", relation === "Other" ? "" : relation)}
              />
              {relation}
            </label>
          ))}

          {isOther && (
            <input
              type="text"
              placeholder="e.g. my neighbour"
              className="w-full mt-2 px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-brand-dark placeholder:text-gray-400"
              value={profile.relation}
              onChange={(e) => changeField("relation", e.target.value)}
            />
          )}
        </section>
      )}

      <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h3 className={TITLE_CLASS}>Allergies</h3>
        <p className={DESCRIPTION_CLASS}>
          Products with these will be added to your "never eat" list.
        </p>
        {ALLERGEN_OPTIONS.map((name) => (
          <label key={name} className="flex items-center gap-3 py-2 cursor-pointer">
            <input
              type="checkbox"
              className={CHECKBOX_CLASS}
              checked={profile.allergens.includes(name)}
              onChange={() => toggleItem("allergens", name)}
            />
            {name}
          </label>
        ))}
      </section>

      <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h3 className={TITLE_CLASS}>Intolerances</h3>
        <p className={DESCRIPTION_CLASS}>
          These products may bother you, so we'll show a warning.
        </p>
        {ALLERGEN_OPTIONS.map((name) => (
          <label key={name} className="flex items-center gap-3 py-2 cursor-pointer">
            <input
              type="checkbox"
              className={CHECKBOX_CLASS}
              checked={profile.intolerances.includes(name)}
              onChange={() => toggleItem("intolerances", name)}
            />
            {name}
          </label>
        ))}
      </section>

      <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h3 className={TITLE_CLASS + " mb-2"}>Religious preferences</h3>
        <label className="flex items-center gap-3 py-2 cursor-pointer">
          <input
            type="checkbox"
            className={CHECKBOX_CLASS}
            checked={profile.halal}
            onChange={() => changeField("halal", !profile.halal)}
          />
          <span className="font-funky text-lg text-brand-dark">Halal products only</span>
        </label>
      </section>

      <section className="bg-white rounded-2xl p-5 mb-5 shadow-sm">
        <h3 className={TITLE_CLASS}>Other ingredients</h3>
        <p className={DESCRIPTION_CLASS + " mb-3"}>
          Not on the list? Add it yourself.
        </p>

        <div className="flex gap-2 mb-3">
          <button
            className={
              "font-funky px-4 py-1.5 rounded-full cursor-pointer " +
              (newItemType === "never" ? "bg-brand-dark text-white" : "bg-brand-light text-brand-dark")
            }
            onClick={() => setNewItemType("never")}
          >
            Never eat
          </button>
          <button
            className={
              "font-funky px-4 py-1.5 rounded-full cursor-pointer " +
              (newItemType === "intolerance" ? "bg-brand-dark text-white" : "bg-brand-light text-brand-dark")
            }
            onClick={() => setNewItemType("intolerance")}
          >
            Intolerance
          </button>
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. palm oil"
            className="flex-1 min-w-0 px-3 py-2.5 border border-gray-300 rounded-xl focus:outline-none focus:border-brand-dark placeholder:font-funky placeholder:text-gray-400"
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
              className="flex items-center gap-1.5 bg-brand-dark text-white px-3 py-1.5 rounded-full text-sm"
            >
              {item}
              <button className="text-xs cursor-pointer" onClick={() => removeCustomItem(item)}>
                ✕
              </button>
            </li>
          ))}
          {profile.customIntolerances.map((item) => (
            <li
              key={item}
              className="flex items-center gap-1.5 bg-brand-light text-brand-dark px-3 py-1.5 rounded-full text-sm"
            >
              {item}
              <button className="text-xs cursor-pointer" onClick={() => removeCustomItem(item)}>
                ✕
              </button>
            </li>
          ))}
        </ul>
      </section>

      {error && <p className="text-center mb-3 text-red-500">{error}</p>}

      <button
        className="font-funky w-full py-3.5 rounded-2xl bg-brand-dark text-white text-xl cursor-pointer hover:bg-brand-darker"
        onClick={handleSave}
      >
        {buttonText}
      </button>
    </div>
  );
}

export default ProfileForm;
