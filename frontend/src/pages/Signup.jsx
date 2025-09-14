import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { handleError, handleSuccess } from "../Utils";

function Signup() {

  const [signupInfo, setSignupInfo] = useState({
    name: "",
    email: "",
    password: ""
  });
  

  const navigate = useNavigate();

  const hadleChange = (e) => {
    const { name, value } = e.target;
    console.log(name, value);
    const copySignupInfo = { ...signupInfo };
    copySignupInfo[name] = value;
    setSignupInfo(copySignupInfo);
  }

  const handleSubmit = async(e) => {
    e.preventDefault();
    const { name, email, password } = signupInfo;

    if(!name || !email || !password){
      return handleError("All fields are required");
    }
    if (name.length < 3) {
      return handleError("Name must be at least 3 characters long");
    }
    if (password.length < 4) {
      return handleError("Password must be at least 4 characters long");
    }

    try{
      const url = "http://localhost:5000/auth/signup";
       const response =  await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(signupInfo)
      });

      const data = await response.json();
      const { success, message, token, name, email } = data;

      if(success){
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify({ name, email }));
        handleSuccess(message);
        setTimeout(() => {
          navigate('/login');
        }, 1000);
      }
      console.log(data);
      if (!response.ok) {
        return handleError(
          data.error?.details?.[0]?.message || data.message || "Signup failed"
        );
      }
    }catch(err){
      handleError(err);
    }
  }



  return (
    <div className="signup-container">
      <h1 className="signup-title">Signup</h1>
      <form
        onSubmit={handleSubmit}
        className="signup-form">
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            onChange={hadleChange}
            type="text"
            name="name"
            autoFocus
            placeholder="Enter Name"
            value={signupInfo.name}
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            onChange={hadleChange}
            type="email" name="email" placeholder="Enter Email"
            value={signupInfo.email}

          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            onChange={hadleChange}
            type="password" name="password" placeholder="Enter Password"
            value={signupInfo.password}
          />
        </div>

        <button type="submit" className="btn-submit">Signup</button>
        <p className="redirect-text">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
      <ToastContainer />
    </div>
  );
}

export default Signup;
