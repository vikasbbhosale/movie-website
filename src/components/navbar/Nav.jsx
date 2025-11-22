import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';

import './nav.css'
import '../movie/Content.jsx'
import { SearchAPIContext } from '../../context/SearchAPI';

function Nav() {
  const { setKeyWord } = useContext(SearchAPIContext);
  const navigate = useNavigate();

  return (
    <div className="nav">
      <div>
   <Link to="/Home"><img className="img" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTx57Px5PZAXXH9_k8oUp9wRBpV0HaP1IySWg&s" /></Link>
      </div>
      <div className="show">
        <input className='search  fa fa-search' onChange={(e) => setKeyWord(e.target.value)} type="text" name="search" placeholder="Search.." />
      </div>
      <div className="nav-links">
        <Link className='nav-btn' to='/Home'>Home</Link>
        <Link className='nav-btn' to='#'>content</Link>
        <Link className='nav-btn' to='/about'>About</Link>
        <Link  className='nav-btn' to='/contact'>Contact Us</Link>
      </div>
      <div>
        <img
          className="login"
          src="https://cdn-icons-png.freepik.com/256/17962/17962852.png?ga=GA1.1.685696065.1739035934"
          onMouseEnter={() => {
            const accountElement = document.querySelector('.account');
            if (accountElement) {
              accountElement.style.display = 'block';
            }
          }}
          onMouseLeave={() => {
            setTimeout(() => {
              const accountElement = document.querySelector('.account');
              if (accountElement) {
                accountElement.style.display = 'none';
              }
            }, 2000);
          }}
        />

        <div className='account'>
          <div className='account-item' onClick={() => navigate('/register')}>Register</div>
          <div className='account-item' onClick={() => navigate('/login')}>Login</div>
        </div>
      </div>
    </div>
  )
}

export default Nav