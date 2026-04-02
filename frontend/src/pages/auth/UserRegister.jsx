import "../../styles/styles.css";
import { Link } from "react-router-dom";
import React from 'react'
import axios from "axios";
import { useNavigate } from "react-router-dom";

const UserRegister = () => {
  const navigate = useNavigate();
    const handleSubmit =async (e) => {
        e.preventDefault();
        const fullName = e.target.fullName.value;
        const email = e.target.email.value;
        const password = e.target.password.value;

        const response = await axios.post("http://localhost:3000/api/auth/user/register", {
            fullName,
            email,
            password
        },{
            withCredentials: true
        })

        console.log(response.data);
        navigate("/");
    }
  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        <h2 className="auth-title">Register as User</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <input id="fullName" name="fullName" type="text" placeholder="Full Name" />
          </div>

          <div className="form-group">
            <input id="email" name="email" type="email" placeholder="Email" />
          </div>

          <div className="form-group">
            <input id="password" name="password" type="password" placeholder="Password" />
          </div>

          <button type='submit'>Create Account</button>

        </form>

        <div className="switch-link">
          Already have an account? <Link to="/user/login">Login</Link>
        </div>

        <div className="switch-link">
          Register as a <Link to="/food-partner/register">Food Partner</Link>
        </div>

      </div>
    </div>
  );
};

export default UserRegister;