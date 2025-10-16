import React, { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";

import "../Styles/careers.css";

function Careers() {
  const [showForm, setShowForm] = useState(false);
  const [selectedJob, setSelectedJob] = useState("");

  const jobs = [
    {
      title: "Software Developer",
      location: "Hyderabad, Telangana",
      type: "Full-Time",
      description:
        "Develop and maintain web applications. Strong knowledge of JavaScript, React, and Spring Boot is required.",
    },
    {
      title: "Staffing Specialist",
      location: "Hyderabad, Telangana",
      type: "Full-Time",
      description:
        "Responsible for recruiting top talent for our clients. Excellent communication and networking skills required.",
    },
    {
      title: "UI/UX Designer",
      location: "Remote",
      type: "Contract",
      description:
        "Design engaging user interfaces and experiences. Proficiency with Figma or Adobe XD is a must.",
    },
  ];

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Application submitted! We will contact you shortly.");
    setShowForm(false);
  };

  return (
    <div className="careers-page">
      <Header />

      {/* --- HERO SECTION --- */}
      <section className="careers-hero">
        <div className="careers-hero-overlay">
          <h1>Join Our Team</h1>
          <p>Grow with us and make an impact through technology & talent</p>
        </div>
      </section>

      {/* --- JOB LISTINGS --- */}
      <section className="careers-content container">
        <h2 className="section-title text-center">Current Openings</h2>
        <div className="jobs-grid">
          {jobs.map((job, index) => (
            <div key={index} className="job-card">
              <h3>{job.title}</h3>
              <p><strong>Location:</strong> {job.location}</p>
              <p><strong>Type:</strong> {job.type}</p>
              <p>{job.description}</p>
              <button className="apply-btn" onClick={() => handleApply(job.title)}>
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* --- APPLY MODAL --- */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="signup-modal" onClick={(e) => e.stopPropagation()}>
            <div className="signup-content">
              <h2>Apply for: {selectedJob}</h2>
              <form className="signup-form" onSubmit={handleSubmit}>
                <input type="text" placeholder="Full Name" required />
                <input type="email" placeholder="Email Address" required />
                <input type="tel" placeholder="Phone Number" required />
                <textarea placeholder="Your Resume or Message" rows="5"></textarea>
                <button type="submit" className="submit-btn">Submit Application</button>
              </form>
              <button className="close-btn" onClick={() => setShowForm(false)}>✕</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}

export default Careers;
