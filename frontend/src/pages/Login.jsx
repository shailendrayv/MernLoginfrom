import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { handleError, handleSuccess } from "../Utils";

function Login() {

  const [loginInfo, setLoginInfo] = useState({
    email: "",
    password: ""
  });


  const navigate = useNavigate();

  const hadleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    const copyLoginInfo = { ...loginInfo };
    copyLoginInfo[name] = value;
    setLoginInfo(copyLoginInfo);
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = loginInfo;

    if (!email || !password) {
      return handleError("All fields are required");
    }
    if (password.length < 4) {
      return handleError("Password must be at least 4 characters long");
    }

    try {
      const url = "http://localhost:5000/auth/login";
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginInfo)
      });
      const data = await response.json();
      const { success, message, token, name, } = data;
      if (success) {
        localStorage.setItem("token", token);
        localStorage.setItem("user",name);
        handleSuccess(message);
        setTimeout(() => {
          navigate('/home');
        }, 1000);
      }
      console.log(data);
      if (!response.ok) {
        // ✅ Show backend error (Joi / duplicate user / etc.)
        return handleError(
          data.error?.details?.[0]?.message || data.message || "Login failed"
        );
      }
    } catch (err) {
      handleError(err);
    }
  }



  return (
    <div className="signup-container">
      <h1 className="signup-title">Login</h1>
      <form
        onSubmit={handleSubmit}
        className="signup-form">


        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            onChange={hadleChange}
            type="email" name="email" placeholder="Enter Email"
            value={loginInfo.email}

          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            onChange={hadleChange}
            type="password" name="password" placeholder="Enter Password"
            value={loginInfo.password}
          />
        </div>

        <button type="submit" className="btn-submit">Login</button>
        <p className="redirect-text">
          Doesn't have an account? <Link to="/signup">Signup</Link>
        </p>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Login;
