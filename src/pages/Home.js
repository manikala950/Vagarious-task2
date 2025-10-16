import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/Herosection';
 import Services from '../components/Services';
import CoreSection from '../components/CoreSection';

function Home() {
  return (
    <div className="home-page">
      <Header />
      
     
      <main>
        { <HeroSection /> }
        {<CoreSection /> }
        {<Services /> }
        <section className="main-content">
          
        </section>
        
        <section className="service-blocks">
           
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;