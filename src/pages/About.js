import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../Styles/App.css';
import '../Styles/about.css';

function About() {
  return (
    <div className="about-page">
      <Header />

      {/* --- HERO SECTION --- */}
      <section className="about-hero">
        <div className="about-hero-overlay">
          <h1>About Vagarious Solutions</h1>
          <p>
            Empowering Businesses Through <span className="highlight">Technology</span>, <span className="highlight">Talent</span> & <span className="highlight">Transformation</span>
          </p>
        </div>
      </section>

      {/* --- WHO WE ARE --- */}
      <section className="about-content container">
        <h2 className="section-title">Who We Are</h2>
        <p className="about-text">
          Vagarious Solutions Pvt Ltd is a forward-thinking IT and Staffing company dedicated to 
          delivering scalable, high-quality solutions. We combine deep technology expertise with 
          human-centered talent management to help organizations achieve excellence.
        </p>
      </section>

      {/* --- OUR CORE VALUES --- */}
      <section className="about-values">
        <div className="container">
          <h2 className="section-title text-center">Our Core Values</h2>
          <div className="values-grid">
            <div className="value-card software">
              <h3>💻 Software Development</h3>
              <p>We design and build robust, user-centric software that drives digital transformation.</p>
            </div>
            <div className="value-card staffing">
              <h3>👥 Staffing Solutions</h3>
              <p>We connect top-tier professionals with organizations to fuel long-term success.</p>
            </div>
            <div className="value-card innovation">
              <h3>🚀 Innovation</h3>
              <p>Innovation is at our core — we constantly explore new tools and methods to deliver smarter outcomes.</p>
            </div>
            <div className="value-card excellence">
              <h3>🌟 Excellence</h3>
              <p>We set high standards and deliver exceptional value in every project we undertake.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- OUR MISSION --- */}
      <section className="about-mission">
        <div className="container mission-grid">
          <div className="mission-text">
            <h2>Our Mission</h2>
            <p>
              To empower enterprises and professionals by delivering outstanding staffing and
              IT development services that foster innovation and accelerate growth.
            </p>
          </div>
          <div className="mission-image">
            <img
              src="https://vagarioussolutions.com/images/team.jpg"
              alt="Our Team"
            />
          </div>
        </div>
      </section>

      {/* --- TEAM SECTION --- */}
      <section className="about-team">
        <div className="container">
          <h2 className="section-title text-center">Meet Our Team</h2>
          <div className="team-grid">
            <div className="team-card">
              <img src="https://randomuser.me/api/portraits/men/31.jpg" alt="CEO" />
              <h4>Ravi Kumar</h4>
              <p>Founder & CEO</p>
            </div>
            <div className="team-card">
              <img src="https://randomuser.me/api/portraits/women/42.jpg" alt="Manager" />
              <h4>Sneha Patel</h4>
              <p>Operations Manager</p>
            </div>
            <div className="team-card">
              <img src="https://randomuser.me/api/portraits/men/55.jpg" alt="Tech Lead" />
              <h4>Arjun Mehta</h4>
              <p>Technical Lead</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default About;
