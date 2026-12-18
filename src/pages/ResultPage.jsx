import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchProductFromApi } from "../utils/api";

function ResultPage() {
  // Get the barcode from the web address
  const { barcode } = useParams();
  const navigate = useNavigate();

  // The product we found (empty at the start)
  const [product, setProduct] = useState(null);

  // true while we wait for the internet
  const [loading, setLoading] = useState(true);

  // Runs when the page opens
  useEffect(() => {
    // Ask the API for the product
    fetchProductFromApi(barcode).then((result) => {
      setProduct(result);
      setLoading(false);
    });
  }, [barcode]);

  // While waiting
  if (loading) {
    return <p className="p-5 text-lg">Loading...</p>;
  }

  // Not found
  if (product === null) {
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

  // Found: show name and ingredients
  return (
    <div className="p-5 pb-24">
      <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
      <p className="text-gray-600 mb-4">Barcode: {product.barcode}</p>

      <div className="bg-white rounded-2xl p-5 mb-4 shadow-sm">
        <h2 className="text-xl font-bold mb-2">Ingredients</h2>
        <p className="text-gray-700">{product.ingredients}</p>
      </div>

      <button
        onClick={() => navigate("/")}
        className="w-full py-3.5 rounded-2xl bg-green-700 text-white text-lg font-bold cursor-pointer hover:bg-green-800"
      >
        Scan another product
      </button>
    </div>
  );
}

export default ResultPage;