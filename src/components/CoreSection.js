import React from 'react';
import '../Styles/App.css';

function CoreSection() {
  return (
    
    <section className="core-section container text-center">
     
      <h2 className="section-title">VAGARIOUS SOLUTIONS</h2>
      <hr></hr>
      <p className="core-strength-text">
        Competitiveness and Quality is what Vagarious brings to its family of clients when it takes on any assignment. 
        Our core strength is offering Staffing Services and IT development.
      </p>


      <div className="staff-image-container">
        <img 
          src="images/img2.jpeg" 
          alt="Vagarious Solutions Staff Team" 
          className="staff-image"
         
        />
      </div>

      <div className="mission-statement">
        <h3 className="sub-heading" >Vagarious Solutions</h3>
        <p>
         Vagarious Solutions is a solitary point IT Staffing and Software solutions provider from small scale businesses to Multi-National organizations. Our solutions do not come out of a box ready to plug and play.
        </p>
        <p>
          We pride ourselves on distinguishing the challenges quickly and designing strategies to address them, continually keeping top of mind our client as requirements for insignificant disruption.
        </p>
      </div>
       <hr></hr>
    </section>
  );
}

export default CoreSection;