// A window that opens on top of the page (the page stays visible behind it)
function Modal({ title, onClose, children }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-page w-full max-w-md max-h-[85vh] overflow-y-auto rounded-3xl shadow-2xl p-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-funky text-3xl text-brand-dark">{title}</h2>
          <button
            className="w-9 h-9 rounded-full bg-white text-gray-500 cursor-pointer hover:bg-brand-light"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {children}
      </div>
    </div>
  );
}

export default Modal;
