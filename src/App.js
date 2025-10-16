import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Careers from './pages/Career';
import './Styles/App.css';
import SoftwareDevelopment from './pages/software';
import Staffing from './pages/staffing';

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/pages/about" element={<About />} />
          <Route path="/pages/Contact" element={<Contact />} />
           <Route path="/pages/Careers" element={<Careers />} />
           <Route path="/pages/software" element={<SoftwareDevelopment />} />
            <Route path="/pages/staffing" element={<Staffing />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
