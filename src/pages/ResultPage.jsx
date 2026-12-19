import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductFromApi } from "../utils/api";
import { getProduct } from "../utils/storage";
import checkProduct from "../utils/checkProduct";

// Reads the saved profile straight from the browser storage.
// Returns null if there is no profile.
function loadProfile() {
  const saved = localStorage.getItem("profile");

  if (saved === null) {
    return null;
  }

  return JSON.parse(saved);
}

function ResultPage() {
  // Get the barcode from the web address, e.g. /result/3017620422003
  const { barcode } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Runs when the page opens, and again if the barcode changes
  useEffect(() => {
    async function loadProduct() {
      setLoading(true);
      setError("");

      // 1. First look in the products the user added
      let found = getProduct(barcode);

      // 2. If it is not there, ask Open Food Facts
      if (!found) {
        try {
          found = await fetchProductFromApi(barcode);
        } catch {
          setError("Could not connect to the internet. Please try again.");
          found = null;
        }
      }

      setProduct(found);
      setLoading(false);
    }

    loadProduct();
  }, [barcode]);

  // Read the saved profile
  const profile = loadProfile();

  // The profile is usable only if it has an allergens list
  const hasProfile = profile !== null && Array.isArray(profile.allergens);

  // --- While we are searching ---
  if (loading) {
    return (
      <div className="text-center mt-20">
        <p className="text-5xl mb-4">🔍</p>
        <p className="text-gray-500">Searching for the product...</p>
      </div>
    );
  }

  // --- Internet problem ---
  if (error) {
    return (
      <div className="text-center mt-20">
        <p className="text-5xl mb-4">📡</p>
        <p className="text-gray-700 mb-6">{error}</p>
        <button
          className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
          onClick={() => navigate("/")}
        >
          Back to scan
        </button>
      </div>
    );
  }

  // --- Product not found anywhere ---
  if (!product) {
    return (
      <div>
        <p className="text-5xl mb-4">🤷</p>
        <h1 className="text-3xl font-bold mb-2">Product not found</h1>
        <p className="text-gray-500 mb-6 leading-relaxed">
          We couldn't find barcode {barcode}. You can add it yourself by
          taking a photo of the ingredients.
        </p>
        <button
          className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
          onClick={() => navigate("/add?barcode=" + barcode)}
        >
          Add this product
        </button>
        <button
          className="w-full mt-3 py-3.5 rounded-2xl border border-gray-300 text-gray-700 cursor-pointer"
          onClick={() => navigate("/")}
        >
          Scan another product
        </button>
      </div>
    );
  }

  // --- No usable profile yet ---
  if (!hasProfile) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-1">{product.name}</h1>
        <p className="text-sm text-gray-400 mb-6">Barcode: {product.barcode}</p>
        <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm text-center">
          <p className="text-4xl mb-3">👤</p>
          <p className="text-gray-700 mb-4">
            Create your profile first, so we can check this product for you.
          </p>
          <button
            className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
            onClick={() => navigate("/profile")}
          >
            Create my profile
          </button>
        </section>
      </div>
    );
  }

  // --- Compare the product with the profile ---
  const result = checkProduct(product, profile);

  let resultBox;

  if (result.isSafe) {
    resultBox = (
      <div className="bg-green-50 border border-green-200 rounded-2xl p-6 mb-4 text-center">
        <p className="text-5xl mb-2">✅</p>
        <p className="text-2xl font-bold text-green-700">Safe for you</p>
      </div>
    );
  } else {
    resultBox = (
      <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-4">
        <p className="text-5xl mb-2 text-center">❌</p>
        <p className="text-2xl font-bold text-red-700 text-center mb-4">
          Not safe for you
        </p>
        <ul className="flex flex-col gap-2">
          {result.problems.map((problem, index) => (
            <li key={index} className="bg-white rounded-xl px-4 py-2 text-red-700">
              <strong>{problem.reason}</strong>
              {problem.word && <span> (found: {problem.word})</span>}
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-1">{product.name}</h1>
      <p className="text-sm text-gray-400 mb-6">Barcode: {product.barcode}</p>

      {resultBox}

      <section className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h2 className="text-lg font-semibold mb-2">Ingredients</h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          {product.ingredients || "No ingredient information."}
        </p>
      </section>

      <p className="text-xs text-gray-400 text-center mb-6">
        ⚠️ Always double-check the label. SafeBite can make mistakes.
      </p>

      <button
        className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
        onClick={() => navigate("/")}
      >
        Scan another product
      </button>
    </div>
  );
}

export default ResultPage;