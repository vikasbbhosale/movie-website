import React from 'react';
import { Link } from 'react-router-dom';
import './account.css';

function Account(props) {
  return (
    <Link className='ancer' to='https://www.netflix.com/in/' target='_blank' rel='noreferrer'>
    <div className='main'>
      <div className='template-container'>
        <div className='img-div'>
          <img className='imgage' src={props.image}  />
         
         
        </div>
        <div className="info">
          <h2 className='info-heading'>Name: {props.title}</h2>
          <p>Released : {props.released}</p>
          
            <span>type : {props.type}</span>
            <span>rating : {props.rating}</span>
            <span>category : {props.category}</span>
          
        </div>
      </div>
      </div>
      </Link>

  );
}

export default Account;