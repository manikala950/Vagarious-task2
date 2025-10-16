import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

import '../Styles/App.css';

// Component to display the contact form and address
function ContactContent() {
  // Simple form submission handler (prevent default behavior)
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted!");
    // You would integrate an actual submission API call here
    alert("Thank you for your message! We will be in touch shortly."); 
  };
    
  // Using a console log as a placeholder for a real alert/notification
  const alert = (message) => {
      console.log(`Notification: ${message}`);
  };

  return (
    <div className="contact-page-content container">
      <h2 className="section-title text-center">Contact Us</h2>
      <p className="text-center core-strength-text">
        We'd love to hear from you! Reach out with any questions or inquiries.
      </p>

      <div className="contact-grid">
        
        {/* Contact Form Section */}
        <div className="contact-form-container">
          <h3>Send Us a Message</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input type="text" id="name" name="name" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" name="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input type="text" id="subject" name="subject" />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="5" required></textarea>
            </div>
            <button type="submit" className="apply-button">Send Message</button>
          </form>
        </div>

        {/* Address and Info Section */}
        <div className="contact-info">
          <h3>Our Details</h3>
          
          <div className="info-block">
            <h4>Address</h4>
            <p>
              Vagarious Solutions Pvt Ltd<br />
              2nd Floor, Spline Arcade,<br />
              Ayyappa Society Main Rd<br />
              Sri Sai Nagar, Madhapur,<br />
              Hyderabad, Telangana-500081.
            </p>
          </div>
          
          <div className="info-block">
            <h4>Email</h4>
            <p>contact@vagarioussolutions.com</p>
          </div>

          <div className="info-block">
            <h4>Phone</h4>
            <p>+91 939271658</p>
          </div>
          
          {/* Map placeholder */}
          <div className="info-block map-footer-style">
            <h4>Location on Map</h4>
            <iframe
                title="Vagarious Solutions Location"
                src="about:blank" 
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}

// Full page component
function Contact() {
  return (
    <div className="contact-page">
      <Header />
      <main style={{ paddingTop: '60px' }}> 
        <ContactContent />
      </main>
      <Footer />
    </div>
  );
}

export default Contact;