import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import ProfilePage from "./pages/ProfilePage";
import ScanPage from "./pages/ScanPage";
import ResultPage from "./pages/ResultPage";
import AddProductPage from "./pages/AddProductPage";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app">

        <main className="content">
          <Routes>
            <Route path="/" element={<ScanPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/result/:barcode" element={<ResultPage />} />
            <Route path="/add" element={<AddProductPage />} />
          </Routes>
        </main>

              <nav className="bottom-nav">
          <NavLink to="/profile">👤 Profile</NavLink>
          <NavLink to="/">📷 Scan</NavLink>
          <NavLink to="/add">➕ Add</NavLink>
        </nav>
      

      </div>
    </BrowserRouter>
  );
}

export default App;