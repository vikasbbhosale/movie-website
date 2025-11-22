import React from "react";
//import { motion } from "framer-motion";
import "./App2.css";
import { useNavigate } from 'react-router-dom';

 function App2() {

    const navigate = useNavigate();

  return (
    <div className="App2">
    <div className="welcome-container">
      
      <h1 className="welcome-title">
        Welcome to Vikas Movie Platform
      </h1>

      
      <button className="welcome-button"  onClick={() => navigate('/Home')}>
        Get Started
      </button>
    </div>
    </div>
  );
}

export default App2;
