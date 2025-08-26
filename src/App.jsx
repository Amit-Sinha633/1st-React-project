import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Amit1 from './components/H1';
import PersonCards from './components/H2';
import Amit3 from './components/H3';

import H4 from './components/H4';
// import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes, Link } from 'react-router-dom';
import './nevbar.css';

function App() {
  return (
    <>
      <BrowserRouter>
        <nav className='style'>
          <Link to="/Home">Home</Link> 
          <Link to="/About"> About</Link> 
          <Link to="/Course"> Course</Link> 
          <Link to="/Contact us"> Contact us</Link>
        </nav>
        <Routes>
          <Route path="/Home" element={<Amit1 />} />
          <Route path="/About" element={<PersonCards/>} />
          <Route path="/Course" element={<Amit3 />} />
          <Route path="/Contact us" element={<H4 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}
export default App;
