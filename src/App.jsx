import React, { useState, useEffect } from 'react';
import './App.css';
import AOS from 'aos';
import 'aos/dist/aos.css';

// React Router
import { HashRouter, Routes, Route } from "react-router-dom";

// Components
import Abo from './components/Abo';
import Contact from './components/Contact';
import Comic from './components/Comic';
import Home from './components/Home';
import Log from './components/Log';
import Sign from './components/Sign';
import Track from './components/Track';

function App() {
  const [count, setCount] = useState(0);

  // Initialize AOS animations
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Comic" element={<Comic />} />
        <Route path="/Track" element={<Track />} />
        <Route path="/Sign" element={<Sign />} />
        <Route path="/Log" element={<Log />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Abo" element={<Abo />} />
      </Routes>
    </HashRouter>
  );
}

export default App;
