import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ProfilePage from "./pages/ProfilePage";
import ScanPage from "./pages/ScanPage";
import ResultPage from "./pages/ResultPage";
import AddProductPage from "./pages/AddProductPage";
import logo from "./assets/logo.png";

// Gives the menu link a different style if it is the current page
function navClass({ isActive }) {
  if (isActive) {
    return "text-brand-dark font-bold";
  }
  return "text-gray-400";
}

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-page text-gray-900">

        <header className="sticky top-0 z-10 bg-page border-b border-brand-light">
          <div className="max-w-md mx-auto px-5 py-3 flex items-center gap-3">
            <img src={logo} alt="SafeBite logo" className="w-11 h-11" />
            <span className="text-2xl font-bold text-brand-dark">SafeBite</span>
          </div>
        </header>

        <main className="max-w-md mx-auto px-5 pt-6 pb-28">
          <Routes>
            <Route path="/" element={<ScanPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/result/:barcode" element={<ResultPage />} />
            <Route path="/add" element={<AddProductPage />} />
          </Routes>
        </main>

        <nav className="fixed bottom-0 left-0 right-0 flex justify-around bg-white border-t border-brand-light py-3">
          <NavLink to="/profile" className={navClass}>👤 Profile</NavLink>
          <NavLink to="/" className={navClass}>📷 Scan</NavLink>
          <NavLink to="/add" className={navClass}>➕ Add</NavLink>
        </nav>

      </div>
    </BrowserRouter>
  );
}

export default App;