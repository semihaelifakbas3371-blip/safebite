import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductFromApi } from "../utils/api";

function ResultPage() {
  // Read the barcode from the web address, like /result/3017620422003
  const { barcode } = useParams();
  const navigate = useNavigate();

  // The page is always in one of these states:
  // "loading", "found", "notFound", or "error"
  const [status, setStatus] = useState("loading");

  // The product, if we found it
  const [product, setProduct] = useState(null);

  // This runs when the page opens, and again if the barcode changes
  useEffect(() => {
    // We need a separate function because useEffect cannot be async itself
    async function loadProduct() {
      setStatus("loading");

      try {
        // Wait for the answer from Open Food Facts
        const result = await fetchProductFromApi(barcode);

        if (result === null) {
          setStatus("notFound");
        } else {
          setProduct(result);
          setStatus("found");
        }
      } catch (error) {
        // Something went wrong, for example no internet
        setStatus("error");
      }
    }

    loadProduct();
  }, [barcode]);

  // While we wait
  if (status === "loading") {
    return (
      <div className="p-5">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  // Something went wrong
  if (status === "error") {
    return (
      <div className="p-5 pb-24">
        <h1 className="text-3xl font-bold mb-2">Something went wrong</h1>
        <p className="text-gray-600 mb-4">
          Check your internet connection and try again.
        </p>
        <button
          onClick={() => navigate("/")}
          className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
        >
          Try again
        </button>
      </div>
    );
  }

  // The product is not in the database
  if (status === "notFound") {
    return (
      <div className="p-5 pb-24">
        <h1 className="text-3xl font-bold mb-2">Product not found</h1>
        <p className="text-gray-600 mb-4">Barcode: {barcode}</p>
        <button
          onClick={() => navigate("/add?barcode=" + barcode)}
          className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
        >
          Add this product
        </button>
      </div>
    );
  }

  // The product was found: show its name and ingredients
  return (
    <div className="p-5 pb-24">
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-4">Barcode: {product.barcode}</p>

      <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h2 className="text-xl font-bold mb-2">Ingredients</h2>
        <p className="text-gray-700">
          {product.ingredients !== ""
            ? product.ingredients
            : "No ingredient information."}
        </p>
      </div>

      <button
        onClick={() => navigate("/scan")}
        className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
      >
        Scan another product
      </button>
    </div>
  );
}

export default ResultPage;