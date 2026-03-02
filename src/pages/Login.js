import React, { useState } from "react";
import style from "./style/auth.module.css";
import Logo from "../logo/logo1.png";
import { Link, useNavigate } from "react-router-dom";
import { request } from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.type === "password" ? "password" : "email"]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      setError("");

      const data = await request("/auth/login", "POST", form);
      // Save token
      localStorage.setItem("token", data.token);
      localStorage.setItem("userId", data.userId);

      // Redirect after login
      navigate("/profile");

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className={style.auth_container}>
      <div className={style.auth_card}>
        
        {/* LEFT */}
        <div className={style.auth_left}>
          <h2>Welcome Back</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={handleChange}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={handleChange}
          />

          {error && <p style={{ color: "red" }}>{error}</p>}

          <button
            className={style.auth_btn}
            onClick={handleLogin}
          >
            Login
          </button>

          <p className={style.switch_text}>
            Don’t have an account?{" "}
            <Link to="/signup" className={style.link}>
              Sign Up
            </Link>
          </p>
        </div>

        {/* RIGHT */}
        <div className={style.auth_right}>
          <img src={Logo} alt="logo" />
          <h3>𝓟𝓸𝓼𝓽𝓸𝓯𝓯𝓲𝓬𝓮</h3>
        </div>

      </div>
    </div>
  );
}

export default Login;
