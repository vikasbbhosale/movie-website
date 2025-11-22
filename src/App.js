import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Body from './components/Body';
import Register from './components/rigister/Register';
import Login from './components/login/Login';
import About from './components/about/About';
import ContactUs from './components/contactUs/ContactUs';
import App2 from './App2';


function App() {
  return (
    <>
      <Router>
        <Routes>
        <Route path="/" element={<App2 />} />
          <Route path="/Home" element={<Body />} />
           <Route path="/register" element={<Register />} />
           <Route path="/login" element={<Login />} />
           <Route path="/about" element={<About />} />
           <Route path="/contact" element={<ContactUs />} />
          
         
        </Routes>
      </Router>
    </>
  );
}

export default App;