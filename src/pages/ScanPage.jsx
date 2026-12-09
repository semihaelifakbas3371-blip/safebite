import { useEffect, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";

function ScanPage() {
  const navigate = useNavigate();

  // Text the user types in the box
  const [manualCode, setManualCode] = useState("");

  // Message shown to the user (error or info)
  const [message, setMessage] = useState("");

  // This runs when the page opens: it starts the camera
  useEffect(() => {
    const scanner = new Html5Qrcode("reader");

    scanner
      .start(
        { facingMode: "environment" }, // back camera
        { fps: 10, qrbox: { width: 250, height: 150 } },
        // This runs when a barcode is read
        (barcode) => {
          navigate("/result/" + barcode);
        },
        // This runs all the time when no barcode is seen. We ignore it.
        () => {}
      )
      .catch(() => {
        setMessage("Camera could not start. Type the barcode below.");
      });

    // This runs when the user leaves the page: it stops the camera.
    // We only stop it if it is really running, and we ignore errors.
    return () => {
      try {
        if (scanner.isScanning) {
          scanner.stop().catch(() => {});
        }
      } catch (error) {
        // The camera was not running, so there is nothing to stop
      }
    };
  }, [navigate]);

  // This runs when the user presses the Search button
  function handleSearch(event) {
    event.preventDefault(); // stop the page from reloading

    const code = manualCode.trim();

    if (code === "") {
      setMessage("Please type a barcode number.");
      return;
    }

    // isNaN checks if the text is NOT a number
    if (isNaN(code)) {
      setMessage("A barcode should contain only numbers.");
      return;
    }

    navigate("/result/" + code);
  }

  return (
    <div className="p-5 pb-24">
      <h1 className="text-3xl font-bold mb-2">Scan Product</h1>
      <p className="text-gray-600 mb-4">
        Point the camera at the barcode, or type the number below.
      </p>

      {/* The camera picture appears inside this box */}
      <div id="reader" className="w-full rounded-2xl overflow-hidden bg-white shadow-sm mb-4"></div>

      {message !== "" && (
        <p className="text-red-600 font-semibold mb-4">{message}</p>
      )}

      <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <form onSubmit={handleSearch}>
          <label className="block text-gray-700 font-semibold mb-2">
            Barcode number
          </label>
          <input
            type="text"
            placeholder="Example: 3017620422003"
            value={manualCode}
            onChange={(event) => setManualCode(event.target.value)}
            className="w-full p-3.5 rounded-2xl border border-gray-300 text-lg mb-3"
          />
          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
}

export default ScanPage;