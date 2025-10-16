import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../Styles/staffing.css";

function Staffing() {
  return (
    <div className="staffing-page">
      <Header />

      {/* --- HERO SECTION --- */}
      <section className="staffing-hero">
        <div className="staffing-hero-overlay">
          <h1>Staffing Services</h1>
          <p>Connecting businesses with the right talent for growth and success.</p>
        </div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section className="staffing-services container">
        <h2 className="section-title text-center">Our Staffing Solutions</h2>
        <div className="services-grid">
          <div className="service-card">
            <img src="/images/st1.jpeg" alt="Permanent Staffing" />
            <h3>Permanent Staffing</h3>
            <p>Recruit top talent for long-term positions tailored to your company's needs.</p>
          </div>
          <div className="service-card">
            <img src="/images/st2.jpeg" alt="Temporary Staffing" />
            <h3>Temporary Staffing</h3>
            <p>Flexible workforce solutions for short-term projects and seasonal demands.</p>
          </div>
          <div className="service-card">
            <img src="/images/st3.jpeg" alt="Executive Search" />
            <h3>Executive Search</h3>
            <p>Identify and recruit leadership talent for senior and critical roles.</p>
          </div>
          <div className="service-card">
            <img src="/images/st4.jpeg" alt="HR Consulting" />
            <h3>HR Consulting</h3>
            <p>Advisory services for talent management, workforce planning, and organizational strategy.</p>
          </div>
        </div>
      </section>

      {/* --- PROCESS SECTION --- */}
      <section className="staffing-process container">
        <h2 className="section-title text-center">Our Staffing Process</h2>
        <div className="process-steps">
          <div className="process-card">
            <h3>1. Talent Analysis</h3>
            <p>Understanding client requirements and job descriptions.</p>
          </div>
          <div className="process-card">
            <h3>2. Candidate Sourcing</h3>
            <p>Using multiple channels to identify suitable candidates.</p>
          </div>
          <div className="process-card">
            <h3>3. Screening & Interviews</h3>
            <p>Assessing skills, experience, and cultural fit.</p>
          </div>
          <div className="process-card">
            <h3>4. Placement & Follow-Up</h3>
            <p>Successful hiring and post-placement support for long-term success.</p>
          </div>
        </div>
      </section>

      {/* --- IMAGE SECTION --- */}
      <section className="staffing-image-section">
        <div className="container">
          <img src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80" alt="Recruitment Team" />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Staffing;
