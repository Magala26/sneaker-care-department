import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from '../home/index.jsx';
import Services from '../services-page/index.jsx';
import Gallery from '../gallery-page/index.jsx';
import Contact from '../contact-page/index.jsx';
import Newsletter from '../newsletter/index.jsx';
import NotFound from '../not-found-page/index.jsx';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/newsletter" element={<Newsletter />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;
