import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "../styles/Sidebar.css";

const Sidebar = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [loadingLogout, setLoadingLogout] = useState(false);

  const navigate = useNavigate();

  const logout = () => {
    if (window.confirm("Yakin ingin logout?")) {
      setLoadingLogout(true);

      setTimeout(() => {
        localStorage.clear();
        navigate("/");
      }, 1500); // 1.5 detik
    }
  };

  return (
    <div className="app-container">
      <button
        className="menu-btn"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <div className={`sidebar ${open ? "show" : ""}`}>
        <h2>💰 Arus Kas</h2>

        <nav className="menu">
          <NavLink to="/dashboard">📊 Dashboard</NavLink>
          <NavLink to="/pemasukan">💵 Pemasukan</NavLink>
          <NavLink to="/pengeluaran">💸 Pengeluaran</NavLink>
          <NavLink to="/riwayat">📜 Riwayat</NavLink>

          <button
            onClick={logout}
            className="logout-btn"
            disabled={loadingLogout}
          >
            {loadingLogout ? "⏳ Logout..." : "Logout"}
          </button>
        </nav>
      </div>

      <div className={`main-content ${open ? "shift" : ""}`}>
        {children}
      </div>
    </div>
  );
};

export default Sidebar;