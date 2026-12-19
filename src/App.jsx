import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, NavLink, Navigate, useLocation } from "react-router-dom";
import ProfilePage from "./pages/ProfilePage";
import ScanPage from "./pages/ScanPage";
import ResultPage from "./pages/ResultPage";
import AddProductPage from "./pages/AddProductPage";
import { hasProfile } from "./utils/storage";
import logo from "./assets/logo.png";
import profileIcon from "./assets/nav-profile.png";
import scanIcon from "./assets/nav-scan.png";
import addIcon from "./assets/nav-add.png";

// Height of the header in pixels
const HEADER_HEIGHT = 104;

// Gives the menu button a shadow if it is the current page
function navClass({ isActive }) {
  let classes =
    "block w-16 h-16 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 active:shadow-xl";

  if (isActive) {
    classes = classes + " shadow-xl";
  } else {
    classes = classes + " shadow-sm";
  }

  return classes;
}

// Everything on the screen (it is inside BrowserRouter so it can read the current page)
function Layout() {
  const [scrollY, setScrollY] = useState(0);
  const location = useLocation();

  // Saves how far the page is scrolled every time the user scrolls
  useEffect(() => {
    function handleScroll() {
      setScrollY(window.scrollY);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // First time: no profile yet, so open the Profile page (it shows "Create profile")
  if (!hasProfile() && location.pathname !== "/profile") {
    return <Navigate to="/profile" replace />;
  }

  // 0 = header fully visible, 1 = header fully gone
  const progress = Math.min(scrollY / HEADER_HEIGHT, 1);

  // The logo gets smaller as the header goes away
  const logoScale = 1 - progress;

  // When the header is fully gone, show the small logo at the bottom left
  const headerGone = progress === 1;

  return (
    <div className="min-h-screen bg-page text-ink">

      <header className="bg-header shadow-md">
        <div className="max-w-md mx-auto px-5 py-3 flex justify-start">
          <img
            src={logo}
            alt="SafeBite logo"
            className="w-20 h-20 origin-left"
            style={{ transform: `scale(${logoScale})` }}
          />
        </div>
      </header>

      <img
        src={logo}
        alt="SafeBite logo"
        className={
          "fixed bottom-6 left-5 w-16 h-16 z-20 rounded-full shadow-md transition-all duration-300 " +
          (headerGone ? "opacity-100 scale-100" : "opacity-0 scale-50 pointer-events-none")
        }
      />

      <main className="max-w-md mx-auto px-5 pt-6 pb-10">
        <Routes>
          <Route path="/" element={<ScanPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/result/:barcode" element={<ResultPage />} />
          <Route path="/add" element={<AddProductPage />} />
        </Routes>
      </main>

      <nav className="fixed left-5 top-1/2 -translate-y-1/2 z-20 flex flex-col gap-3">
        <NavLink to="/profile" className={navClass}>
          <img src={profileIcon} alt="Profile" className="w-full h-full" />
        </NavLink>
        <NavLink to="/" className={navClass}>
          <img src={scanIcon} alt="Scan" className="w-full h-full" />
        </NavLink>
        <NavLink to="/add" className={navClass}>
          <img src={addIcon} alt="Add" className="w-full h-full" />
        </NavLink>
      </nav>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;
