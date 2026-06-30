import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../styles/Login.css";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const login = async () => {
  setLoading(true);

  try {
    const res = await fetch("http://localhost/arus-kas-api/login.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    await new Promise(resolve => setTimeout(resolve, 1500));

    if (data.status === "success") {
      localStorage.setItem("login", "true");
      navigate("/dashboard");
    } else {
      setError("Username atau password salah");
    }
  } catch {
    setError("Server error");
  }

  setLoading(false);
};

  return (
    <div className="login-container">
        <div className="login-content">
    <div className="brand-section">
  <h1 className="brand-title">
    Sistem Arus Kas
    <br />
    <span>Pancong MUMU</span>
  </h1>

  <p className="brand-subtitle">
    Pintar dalam menghitung arus kas anda dengan lebih cepat,
    akurat, dan terorganisir.
  </p>
</div>
      <div className="login-box">

        <h2>Login</h2>

        <input
          placeholder="Username"
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={login}>
  {loading ? "⏳ Loading..." : "Login"}
</button>
<Link to="/LupaPassword" style={{
    fontSize: "12px",
    color: "#6366f1",
    textAlign: "center",
    textDecoration: "none",
    cursor: "pointer",
    marginTop: "5px",
  }}>Lupa password?</Link>
        <p className="error">{error}</p>

        

      </div>
    </div>
    </div>
  );
}

export default Login;