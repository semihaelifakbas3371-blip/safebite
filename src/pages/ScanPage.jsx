import { useEffect, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";

// This page lets the user scan a barcode with the camera,
// or type the barcode number by hand.
function ScanPage() {
  const navigate = useNavigate();

  // The number the user types in the manual input box
  const [manualCode, setManualCode] = useState("");

  // A short message for the user (camera problem or input problem)
  const [message, setMessage] = useState("");

  // Start the camera when the page opens
  useEffect(() => {
    const scanner = new Html5Qrcode("reader");
    let alreadyFound = false;

    // Called by the scanner every time it reads a barcode
    function handleScanSuccess(decodedText) {
      // Ignore extra reads of the same barcode
      if (alreadyFound) {
        return;
      }
      alreadyFound = true;
      navigate(`/result/${decodedText}`);
    }

    // Called many times per second when no barcode is in view.
    // We do nothing here.
    function handleScanError() {}

    // Ask the browser for the camera (back camera first)
    const startPromise = scanner
      .start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 250, height: 150 } },
        handleScanSuccess,
        handleScanError
      )
      .catch(() => {
        // The camera could not start (no permission, no camera, or not HTTPS)
        setMessage("Camera could not start. You can type the barcode below.");
      });

    // Cleanup: when the user leaves this page, stop the camera
    return () => {
      startPromise
        .then(() => {
          if (scanner.isScanning) {
            return scanner.stop();
          }
        })
        .catch(() => {});
    };
  }, [navigate]);

  // Runs when the user presses the "Search" button
  function handleManualSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault();

    const code = manualCode.trim();

    if (code === "") {
      setMessage("Please type a barcode number.");
      return;
    }

    // A barcode contains only digits
    if (!/^\d+$/.test(code)) {
      setMessage("A barcode should contain only numbers.");
      return;
    }

    navigate(`/result/${code}`);
  }

  return (
    <div className="p-5 pb-24">
      <h1 className="text-3xl font-bold mb-2">Scan Product</h1>
      <p className="text-gray-600 mb-4">
        Point the camera at the barcode, or type the number below.
      </p>

      {/* The camera preview is drawn inside this box */}
      <div
        id="reader"
        className="w-full rounded-2xl overflow-hidden bg-white shadow-sm mb-4"
      ></div>

      {/* Error or info message */}
      {message !== "" && (
        <p className="text-red-600 font-semibold mb-4">{message}</p>
      )}

      {/* Manual barcode input */}
      <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <form onSubmit={handleManualSubmit}>
          <label className="block text-gray-700 font-semibold mb-2">
            Barcode number
          </label>
          <input
            type="text"
            inputMode="numeric"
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