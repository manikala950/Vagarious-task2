import React from 'react';
import { FaFacebookF, FaLinkedinIn, FaTwitter, FaInstagram } from 'react-icons/fa';
import '../Styles/footer.css'; // optional: for styling

function Footer() {
  return (
    <footer className="footer-container">
      <div className="footer-content container">

        {/* --- SOCIAL LINKS --- */}
        <div className="footer-section social-links">
          <h4>JOIN US ON</h4>
          <div className="icons">
            <a
              href="https://www.facebook.com/vagarioussolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="facebook"
            >
              <FaFacebookF />
            </a>
            <a
              href="https://www.linkedin.com/company/vagarioussolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="linkedin"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="https://twitter.com/vagarioussolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
              className="twitter"
            >
              <FaTwitter />
            </a>
            <a
              href="https://www.instagram.com/vagarioussolutions"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        {/* --- COMPANY LINKS --- */}
        <div className="footer-section company-links">
          <h4>COMPANY</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/service">Service</a></li>
            <li><a href="/careers">Careers</a></li>
            <li><a href="/contact">Contact Us</a></li>
          </ul>
        </div>

        {/* --- ADDRESS --- */}
        <div className="footer-section address">
          <h4>ADDRESS</h4>
          <p>
            Vagarious Solutions Pvt Ltd<br />
            2nd Floor, Spline Arcade,<br />
            Ayyappa Society Main Rd,<br />
            Sri Sai Nagar, Madhapur,<br />
            Hyderabad, Telangana - 500081.
          </p>
        </div>

        {/* --- MAP --- */}
        <div className="footer-section map">
          <h4>LOCATION</h4>
          <div className="map-placeholder">
            <iframe
              title="Vagarious Solutions Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.278940913684!2d78.38987657420633!3d17.446358283450916!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97244d6395b1%3A0x9673bc9d99225ed!2sVagarious%20Solutions%20Pvt.Ltd!5e0!3m2!1sen!2sin!4v1760534117431!5m2!1sen!2sin"
              width="100%"
              height="200"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="copyright-bar">
        <div className="container">
          &copy; {new Date().getFullYear()} Vagarious Solutions Pvt Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;
