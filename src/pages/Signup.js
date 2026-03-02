import React, { useState } from "react";
import style from "./style/auth.module.css";
import Logo from "../logo/logo1.png";
import { Link, useNavigate } from "react-router-dom";
import { request } from "../services/api";

function Signup() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await request("/auth/signup", "POST", {
        email,
        firstName,
        lastName,
        username,
        password,
      });

      navigate("/login");
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className={style.auth_container}>
      <div className={style.auth_card}>

        {/* LEFT */}
        <div className={style.auth_left}>
          <h2>Create Account</h2>

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <div className={style.row}>
            <input
              type="text"
              placeholder="First Name"
              onChange={(e) => setFirstName(e.target.value)}
            />
            <input
              type="text"
              placeholder="Last Name"
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>

          <input
            type="text"
            placeholder="Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <input type="date" />

          <button className={style.auth_btn} onClick={handleSignup}>
            Sign Up
          </button>

          <p className={style.switch_text}>
            Already have an account?
            <Link to="/login" className={style.link}> Login</Link>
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

export default Signup;
