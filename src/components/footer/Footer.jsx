import React from 'react';
import './footer.css';

function Footer() {
  return (
    <footer className='main-footer'>
      <div className='footer-container'>
        <div className='footer-section'>
          <img className='footer-logo' src='https://i.pinimg.com/736x/fa/1f/f7/fa1ff7ddd23d6e9ef97eea16f1342258.jpg' alt='logo' />
          <h4>About Us</h4>
          <p>We are a movie website dedicated to providing the latest movie information and reviews.</p>
        </div>
        <div className='footer-section'>
          <h4>Quick Links</h4>
          <ul>
            <li><a href='/'>Home</a></li>
            <li><a href='/about'>About</a></li>
            <li><a href='/contact'>Contact Us</a></li>
            <li><a href='/privacy'>Privacy Policy</a></li>
          </ul>
        </div>
        <div className='footer-section'>
          <h4>Follow Us</h4>
          <div className='social-icons'>
            <a href='https://www.facebook.com' ><img className='icon' src="https://cdn-icons-png.flaticon.com/128/5968/5968764.png"/></a>
            <a href='https://www.twitter.com'   ><img className='icon' src="https://cdn-icons-png.flaticon.com/128/14417/14417709.png"/></a>
            <a href='https://www.instagram.com' ><img className='icon' src="https://cdn-icons-png.flaticon.com/128/174/174855.png"/></a>
            <a href='https://www.linkedin.com'  ><img className='icon' src="https://cdn-icons-png.flaticon.com/128/3536/3536505.png"/></a>
          </div>
        </div>
      </div>
      <div className='footer-bottom'>
        <p>&copy; movie website 2025</p>
      </div>
    </footer>
  );
}

export default Footer;