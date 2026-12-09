import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Tesseract from "tesseract.js";
import { saveProduct } from "../utils/storage";

export default function AddProductPage() {
  const [params] = useSearchParams();
  const [name, setName] = useState("");
  const [barcode, setBarcode] = useState(params.get("barcode") || "");
  const [ingredients, setIngredients] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handlePhoto(e) {
    const file = e.target.files[0];
    if (!file) return;
    setLoading(true);
    setMessage("Etiket okunuyor, biraz bekle…");
    try {
      const result = await Tesseract.recognize(file, "tur+eng");
      setIngredients(result.data.text.trim());
      setMessage("Okundu! Hatalar olabilir, lütfen kontrol edip düzelt.");
    } catch {
      setMessage("Fotoğraf okunamadı. İçeriği elle yazabilirsin.");
    }
    setLoading(false);
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !barcode.trim() || !ingredients.trim()) {
      setMessage("Lütfen tüm alanları doldur.");
      return;
    }
    saveProduct({ name: name.trim(), barcode: barcode.trim(), ingredients: ingredients.trim() });
    setMessage("✅ Ürün kaydedildi!");
    setName(""); setBarcode(""); setIngredients("");
  }

  return (
    <div>
      <h2>Ürün Ekle</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Ürün adı" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Barkod" value={barcode} onChange={(e) => setBarcode(e.target.value)} />

        <label>
          📷 Etiketin fotoğrafını çek
          <input type="file" accept="image/*" capture="environment" onChange={handlePhoto} hidden />
        </label>

        <textarea
          rows={6}
          placeholder="İçindekiler"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />
        <button type="submit" disabled={loading}>Kaydet</button>
      </form>
      {loading && <p>⏳ Yükleniyor…</p>}
      {message && <p>{message}</p>}
    </div>
  );
}