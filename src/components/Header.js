import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../Styles/header.css";


function Header() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <header className="header">
        <div className="container header-content">
          {/* Logo */}
          <div className="logo-container">
            <img
              src="https://vagarioussolutions.com/images/vagarious.png"
              alt="VAGARIOUS SOLUTIONS Pvt Ltd Logo"
              className="logo"
            />
          </div>

          {/* Navigation */}
          <nav className="navbar">
            <ul>
              <li><Link to="/">Home</Link></li>
             
              <details className="dropdown">
                <summary>Services</summary>
               <li> <Link to="/pages/software">Software Development</Link></li>
               <li> <Link to="/pages/staffing">Staffing</Link></li>
              </details>
              <li><Link to="/pages/Careers">Careers</Link></li>
               <li><Link to="/pages/about">About Us</Link></li>
              <li><Link to="/pages/Contact">Contact Us</Link></li>
            </ul>
          </nav>

          {/* Apply Button */}
          <button className="apply-button" onClick={() => setShowForm(true)}>
            Apply Here
          </button>
        </div>
      </header>

      {/* Signup Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="signup-modal" onClick={(e) => e.stopPropagation()}>
           
             <button className="close-btn" onClick={() => setShowForm(false)}>
                ✕
              </button>
            <div className="signup-content">
              <h2>Apply for an Opportunity</h2>
              <form className="signup-form">
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="tel" placeholder="Phone Number" required />
                <textarea placeholder="Your Message or Resume Summary"></textarea>
                <button type="submit" className="submit-btn">
                  Submit Application
                </button>
              </form>
             
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Header;
