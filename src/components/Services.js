import React from 'react';
 import '../Styles/App.css';

function ServicesBanner() {
  return (
    <section className="services-banner-section container">
      <div className="service-block software-block">
        {/* Placeholder image for Software */}
        <img 
          src="https://vagarioussolutions.com/images/Software.jpeg" 
          alt="Software Development" 
          className="service-image"
        />
        
        <div className="service-text-content">
          <h3>Software Development</h3>
          <p>
            Explore job opportunities and what it's like to be a software engineer at Vagarious.
          </p>
          <button className="view-jobs-button">View open jobs</button>
        </div>
      </div>

      <div className="service-block staffing-block">
        {/* Placeholder image for Staffing */}
        <img 
          src="https://vagarioussolutions.com/images/staffing.jpeg" 
          alt="Staffing Solutions" 
          className="service-image"
        />

        <div className="service-text-content">
          <h3>Staffing</h3>
          <p>
            Getting you the right job is what get's us going, and we don't stop there.
          </p>
          <button className="view-jobs-button">View open jobs</button>
        </div>
      </div>
    </section>
  );
}

export default ServicesBanner;