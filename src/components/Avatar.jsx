import { AVATARS } from "../utils/avatars";

// Sizes for the round picture
const SIZES = {
  sm: "w-12 h-12 text-2xl",
  md: "w-16 h-16 text-3xl",
  lg: "w-24 h-24 text-5xl",
};

// Shows a round profile picture
function Avatar({ avatarId, size }) {
  const avatar = AVATARS.find((item) => item.id === avatarId) || AVATARS[0];
  const sizeClass = SIZES[size] || SIZES.md;

  if (avatar.image) {
    return (
      <img
        src={avatar.image}
        alt="Profile picture"
        className={sizeClass + " rounded-full object-cover border-4 border-white shadow-md"}
      />
    );
  }

  return (
    <div
      className={
        sizeClass +
        " rounded-full flex items-center justify-center border-4 border-white shadow-md " +
        avatar.color
      }
    >
      {avatar.emoji}
    </div>
  );
}

export default Avatar;
