import "../../styles/styles.css";
import React from 'react'
import { Link } from "react-router-dom";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerLogin = () => {
  const navigate = useNavigate();
    const handleSubmit = async (e) => { 
      e.preventDefault();
      const email = e.target.email.value;
      const password = e.target.password.value;

      const response = await axios.post("http://localhost:3000/api/auth/food-partner/login", {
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

        <h2 className="auth-title">Food Partner Login</h2>

        <form  onSubmit={handleSubmit}>

          <div className="form-group">
            <input id="email" name="email" type="email" placeholder="Restaurant Email" />
          </div>

          <div className="form-group">
            <input  id="password" name="password" type="password" placeholder="Password" />
          </div>

          <button type='submit'>Login</button>

        </form>

        <div className="switch-link">
          New Partner? <Link to="/food-partner/register">Partner Register</Link>
        </div>

      </div>
    </div>
  );
};

export default PartnerLogin;