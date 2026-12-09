import { useEffect, useRef, useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import { useNavigate } from "react-router-dom";

function ScanPage() {
  const navigate = useNavigate();

  // Keeps the scanner object so we can stop it later
  const scannerRef = useRef(null);

  // true while the camera is running
  const [cameraOn, setCameraOn] = useState(false);

  // Text the user types in the box
  const [manualCode, setManualCode] = useState("");

  // Message shown to the user
  const [message, setMessage] = useState("");

  // Runs when the user presses the "Start camera" button
  function startCamera() {
    setMessage("");
    const scanner = new Html5Qrcode("reader");
    scannerRef.current = scanner;

    scanner
      .start(
        { facingMode: "environment" }, // back camera
        { fps: 10, qrbox: { width: 250, height: 150 } },
        // This runs when a barcode is read
        (barcode) => {
          stopCamera();
          navigate("/result/" + barcode);
        },
        // This runs when no barcode is seen. We ignore it.
        () => {}
      )
      .then(() => {
        setCameraOn(true);
      })
      .catch(() => {
        setMessage("Camera could not start. Type the barcode below.");
      });
  }

  // Runs when the user presses "Stop camera" or after a barcode is read
  function stopCamera() {
    const scanner = scannerRef.current;
    if (scanner && scanner.isScanning) {
      scanner.stop();
    }
    setCameraOn(false);
  }

  // Runs when the user leaves this page: turn the camera off
  useEffect(() => {
    return () => {
      const scanner = scannerRef.current;
      if (scanner && scanner.isScanning) {
        scanner.stop();
      }
    };
  }, []);

  // Runs when the user presses the Search button
  function handleSearch(event) {
    event.preventDefault(); // stop the page from reloading

    const code = manualCode.trim();

    if (code === "") {
      setMessage("Please type a barcode number.");
      return;
    }

    // isNaN is true when the text is NOT a number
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
        Press Start, then point the camera at the barcode, or type the number below.
      </p>

      {/* Start or stop button */}
      {cameraOn ? (
        <button
          onClick={stopCamera}
          className="w-full py-3.5 rounded-2xl bg-gray-600 text-white text-lg font-bold cursor-pointer hover:bg-gray-700 mb-4"
        >
          Stop camera
        </button>
      ) : (
        <button
          onClick={startCamera}
          className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800 mb-4"
        >
          Start camera
        </button>
      )}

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