import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Register() {

  const [data, setData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const navigate = useNavigate();

  const handleRegister = async () => {

    if (!data.name.trim()) {
      alert("Name required ❗");
      return;
    }

    if (!data.email.trim()) {
      alert("Email required ❗");
      return;
    }

    if (!data.password.trim()) {
      alert("Password required ❗");
      return;
    }

    try {
      await API.post("/auth/register", data);
      alert("Registered Successfully 🎉");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Registration Failed ❌");
    }
  };

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(to right, #667eea, #764ba2)"
    }}>

      <div style={{
        background: "white",
        padding: "40px",
        borderRadius: "15px",
        width: "320px",
        textAlign: "center"
      }}>

        <h2>Create Account</h2>

        <input placeholder="Name"
          onChange={(e)=>setData({...data, name:e.target.value})}
          style={inputStyle}
        />

        <input placeholder="Email"
          onChange={(e)=>setData({...data, email:e.target.value})}
          style={inputStyle}
        />

        <input type="password" placeholder="Password"
          onChange={(e)=>setData({...data, password:e.target.value})}
          style={inputStyle}
        />

        <button onClick={handleRegister} style={btnStyle}>
          Register
        </button>

      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const btnStyle = {
  width: "100%",
  padding: "10px",
  background: "#667eea",
  color: "white",
  border: "none",
  borderRadius: "6px"
};