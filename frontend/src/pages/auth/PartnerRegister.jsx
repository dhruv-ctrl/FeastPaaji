import "../../styles/styles.css";
import { Link } from "react-router-dom";
import React from 'react'
import axios from "axios";
import { useNavigate } from "react-router-dom";

const PartnerRegister = () => {
  const navigate = useNavigate();
    const handleSubmit = async (e) => { 
      e.preventDefault();
      const name = e.target.restaurantName.value;
      const contactName = e.target.contactName.value;
      const phone = e.target.phone.value;
      const email = e.target.email.value;
      const password = e.target.password.value;
      const address = e.target.address.value;

      const response = await axios.post("http://localhost:3000/api/auth/food-partner/register", {
        name,
        contactName,
        phone,
        email,
        password,
        address
      },{
        withCredentials: true
      })
      console.log(response.data);
      navigate("/");

    }
  return (
    <div className="auth-wrapper">
      <div className="auth-card">

        <h2 className="auth-title">Register as Food Partner</h2>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <input id="restaurantName" name="restaurantName" type="text" placeholder="Restaurant Name" />
          </div>

          <div className="form-group">
            <input id="contactName" name="contactName" type="text" placeholder="Contact Name" />
          </div>

          {/* Phone Number Field */}
          <div className="form-group">
            <input id="phone" name="phone" type="tel" placeholder="Phone Number" />
          </div>

          <div className="form-group">
            <input id="email" name="email" type="email" placeholder="Email" />
          </div>

          <div className="form-group">
            <input id="password" name="password" type="password" placeholder="Password" />
          </div>

          {/* Address Field */}
          <div className="form-group" >
            <textarea  id="address" name="address"
              placeholder="Restaurant Address"
              rows="3"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                background: "var(--input-bg)",
                color: "var(--text-color)"
              }}
            />
          </div>

          <button type='submit'>Create Partner Account</button>

        </form>

        <div className="switch-link">
          Already registered? <Link to="/food-partner/login">Login</Link>
        </div>

        <div className="switch-link">
          Register as <Link to="/user/register">Normal User</Link>
        </div>

      </div>
    </div>
  );
};

export default PartnerRegister;