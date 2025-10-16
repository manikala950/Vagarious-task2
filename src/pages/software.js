import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../Styles/software.css";

function SoftwareDevelopment() {
  return (
    <div className="software-page">
      <Header />

      {/* --- HERO SECTION --- */}
      <section className="software-hero">
        <div className="software-hero-overlay">
          <h1>Software Development Services</h1>
          <p>We build scalable, innovative, and high-quality software solutions.</p>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section className="software-services container">
        <h2 className="section-title text-center">What We Offer</h2>
        <div className="services-grid">
          <div className="service-card">
          <img src="/images/img1.jpg" alt="Web Development" />

            <h3>Web Development</h3>
            <p>Modern responsive websites and web applications using React, Angular, and Spring Boot.</p>
          </div>
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=500&q=80" alt="Mobile Apps" />
            <h3>Mobile Applications</h3>
            <p>iOS and Android apps with great UX, smooth performance, and scalable architecture.</p>
          </div>
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=500&q=80" alt="Cloud Solutions" />
            <h3>Cloud Solutions</h3>
            <p>Cloud-based systems, API integration, and scalable backend solutions for your business.</p>
          </div>
        </div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className="software-process container">
        <h2 className="section-title text-center">Our Development Process</h2>
        <div className="process-steps">
          <div className="process-card">
            <h3>1. Requirements Gathering</h3>
            <p>Understanding your business goals and technical requirements.</p>
          </div>
          <div className="process-card">
            <h3>2. Design & Prototyping</h3>
            <p>Creating wireframes, UI/UX designs, and prototypes for clarity.</p>
          </div>
          <div className="process-card">
            <h3>3. Development</h3>
            <p>Building scalable, secure, and maintainable applications using latest tech.</p>
          </div>
          <div className="process-card">
            <h3>4. Testing & Deployment</h3>
            <p>Thorough QA, performance testing, and deployment on cloud or servers.</p>
          </div>
        </div>
      </section>

      {/* --- IMAGE SECTION --- */}
      <section className="software-image-section">
        <div className="container">
          <img src="https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80" alt="Team at Work" />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default SoftwareDevelopment;
