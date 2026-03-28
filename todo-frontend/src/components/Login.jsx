import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {

  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await API.post("/auth/login", data);
      localStorage.setItem("user", JSON.stringify(res.data));
      navigate("/dashboard");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(to right, #667eea, #764ba2)",
      fontFamily: "Segoe UI"
    }}>

      {/* CARD */}
      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "15px",
        width: "320px",
        textAlign: "center",
        boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
      }}>

        <h2 style={{ marginBottom: "20px" }}>Welcome Back 👋</h2>

        <input
          placeholder="Email"
          style={inputStyle}
          onChange={(e)=>setData({...data, email:e.target.value})}
        />

        <input
          type="password"
          placeholder="Password"
          style={inputStyle}
          onChange={(e)=>setData({...data, password:e.target.value})}
        />

        <button onClick={handleLogin} style={btnStyle}>
          🔐 Login
        </button>

        {/* REGISTER BUTTON */}
        <p style={{ marginTop: "15px" }}>
          Don't have an account?
        </p>

        <button
          onClick={()=>navigate("/register")}
          style={registerBtn}
        >
          Register
        </button>

      </div>
    </div>
  );
}

// 🎨 STYLES
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc"
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#667eea",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontSize: "16px"
};

const registerBtn = {
  width: "100%",
  padding: "10px",
  background: "#4caf50",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "5px"
};