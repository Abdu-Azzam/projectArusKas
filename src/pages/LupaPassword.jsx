import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";

function LupaPassword() {
  const [username, setUsername] = useState("");
  const [birthdate, setBirthdate] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const [loadingReset, setLoadingReset] = useState(false);

  const navigate = useNavigate();

  const resetPassword = () => {
  setLoadingReset(true);

  setTimeout(() => {
    fetch("http://localhost/arus-kas-api/forgot.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        birthdate,
        newPassword,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        setMessage(data.message);

        if (data.status === "success") {
          setTimeout(() => {
            navigate("/");
          }, 1500);
        }
      })
      .catch(() => {
        setMessage("Server tidak bisa diakses");
      })
      .finally(() => {
        setLoadingReset(false);
      });
  }, 1500);
};

 return (
  <div className="login-container">
    <div className="login-content">


      <div className="login-box">

        <h2>Lupa Password</h2>

        <p className="subtitle">
          Masukkan username dan tanggal lahir untuk membuat password baru
        </p>

        <input
          type="date"
          onChange={(e) => setBirthdate(e.target.value)}
        />

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password baru"
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button
          onClick={resetPassword}
          disabled={loadingReset}
        >
          {loadingReset
            ? "⏳ Memproses..."
            : "Ubah Password"}
        </button>

        <p className="error">{message}</p>

        <Link to="/" className="forgot-text">
          ← Kembali ke Login
        </Link>

      </div>

    </div>
  </div>
);
}

export default LupaPassword;