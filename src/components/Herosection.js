import React from 'react';
import '../Styles/App.css';

function HeroSection() {
  return (
    <section 
      className="hero-section" 
     style={{ 
  backgroundImage: 'url("images/img1.jpg")',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  height: '400px',
}}>
  {/* content */}

    
      <div className="hero-overlay">
        <div className="container text-center">
          <h1 className="hero-title">Welcome to Vagarious Solutions</h1>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
