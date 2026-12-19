import { useState } from "react";
import Modal from "../components/Modal";
import ProfileForm from "../components/ProfileForm";
import Avatar from "../components/Avatar";
import {
  getProfiles,
  getProfile,
  saveProfile,
  setActiveProfileId,
  deleteProfile,
} from "../utils/storage";

// Returns the id of the selected profile, or null if there is none
function loadActiveId() {
  const profile = getProfile();

  if (profile) {
    return profile.id;
  }
  return null;
}

// Makes an empty profile ("Me" for the first one, "Child" for extra ones)
function makeEmptyProfile(isFirst) {
  return {
    id: "",
    name: "",
    avatar: isFirst ? "cheesecake" : "star",
    relation: isFirst ? "Me" : "My child",
    allergens: [],
    intolerances: [],
    halal: false,
    customItems: [],
    customIntolerances: [],
  };
}

// "Never eat" list of a profile: allergies + custom "never eat" ingredients
function getNeverEat(profile) {
  return [...profile.allergens, ...profile.customItems];
}

// "Intolerance" list of a profile (old profiles may not have these lists)
function getIntolerances(profile) {
  return [...(profile.intolerances || []), ...(profile.customIntolerances || [])];
}

// One small line on the profile card (title + tags)
function CardRow({ title, items, strong }) {
  return (
    <div className="flex items-start gap-2">
      <p className="font-funky text-sm text-brand-dark w-20 shrink-0">{title}</p>
      <div className="flex flex-wrap gap-1">
        {items.length === 0 && <span className="text-xs text-gray-400">—</span>}
        {items.map((item) => (
          <span
            key={item}
            className={
              "px-2 py-0.5 rounded-full text-xs " +
              (strong ? "bg-brand-dark text-white" : "bg-brand-light text-brand-dark")
            }
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function ProfilePage() {
  const [profiles, setProfiles] = useState(getProfiles);
  const [activeId, setActiveId] = useState(loadActiveId);

  // The profile shown in the window (null = window is closed)
  const [editingProfile, setEditingProfile] = useState(null);

  const isFirstProfile = profiles.length === 0;

  // Opens the window with an empty profile
  function openCreate() {
    setEditingProfile(makeEmptyProfile(isFirstProfile));
  }

  // Opens the window with an existing profile
  function openEdit(profile) {
    setEditingProfile(profile);
  }

  // Closes the window
  function closeWindow() {
    setEditingProfile(null);
  }

  // Saves the profile from the window, then closes it
  function handleSave(profile) {
    let savedProfile = profile;

    // A new profile doesn't have an id yet, so give it one and select it
    if (profile.id === "") {
      savedProfile = { ...profile, id: Date.now().toString() };
      setActiveProfileId(savedProfile.id);
      setActiveId(savedProfile.id);
    }

    saveProfile(savedProfile);
    setProfiles(getProfiles());
    closeWindow();
  }

  // Selects another profile
  function switchProfile(id) {
    setActiveProfileId(id);
    setActiveId(id);
  }

  // Deletes a profile (the user's own "Me" profile can't be deleted)
  function removeProfile(id) {
    deleteProfile(id);
    setProfiles(getProfiles());
    setActiveId(loadActiveId());
  }

  return (
    <div>
      <h1 className="font-funky text-4xl text-brand-dark mb-6">Profiles</h1>

      {isFirstProfile && (
        <div className="bg-white rounded-2xl border border-brand p-8 text-center">
          <p className="text-5xl mb-3">🍪</p>
          <p className="font-funky text-2xl text-brand-dark mb-1">No profile yet</p>
          <p className="text-sm text-gray-400 mb-5">
            Create your profile so we know what you avoid.
          </p>
          <button
            className="font-funky text-lg px-6 py-3 rounded-2xl bg-brand-dark text-white cursor-pointer hover:bg-brand-darker"
            onClick={openCreate}
          >
            + Create profile
          </button>
        </div>
      )}

      <ul className="flex flex-col gap-3">
        {profiles.map((profile) => (
          <li
            key={profile.id}
            className={
              "bg-white rounded-2xl p-4 cursor-pointer transition-all border " +
              (profile.id === activeId ? "border-brand-dark shadow-md" : "border-brand-light")
            }
            onClick={() => switchProfile(profile.id)}
          >
            <div className="flex items-center gap-4">
              <Avatar avatarId={profile.avatar} size="md" />

              <div className="flex-1 min-w-0">
                <p className="font-funky text-2xl text-brand-dark">{profile.name}</p>
                <span className="font-funky text-sm text-gray-400">{profile.relation}</span>
              </div>

              <div className="flex flex-col gap-1">
                <button
                  className="text-sm text-brand-dark cursor-pointer hover:underline"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEdit(profile);
                  }}
                >
                  Edit
                </button>
                {profile.relation !== "Me" && (
                  <button
                    className="text-sm text-gray-400 cursor-pointer hover:text-red-500"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeProfile(profile.id);
                    }}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>

            <div className="flex flex-col gap-1.5 mt-3 pt-3 border-t border-brand-light">
              <CardRow title="Never eat" items={getNeverEat(profile)} strong={true} />
              <CardRow title="Intolerance" items={getIntolerances(profile)} strong={false} />
              <CardRow title="Halal" items={profile.halal ? ["Halal only"] : []} strong={false} />
            </div>
          </li>
        ))}
      </ul>

      {!isFirstProfile && (
        <button
          className="font-funky text-lg w-full mt-4 py-3 rounded-2xl border-2 border-dashed border-brand text-brand-dark cursor-pointer hover:bg-brand-light"
          onClick={openCreate}
        >
          + Add profile (child, family, friend)
        </button>
      )}

      {editingProfile && (
        <Modal
          title={editingProfile.id === "" ? "Create profile" : "edit profile"}
          onClose={closeWindow}
        >
          <ProfileForm
            startProfile={editingProfile}
            askRelation={editingProfile.relation !== "Me"}
            buttonText="Save"
            onSave={handleSave}
          />
        </Modal>
      )}
    </div>
  );
}

export default ProfilePage;
