import React from 'react';
import './NotFound.css';

const NotFound = () => {
  return (
    <div className="not-found-container">
      <div className="stars"></div>
      <div className="stars2"></div>
      <div className="stars3"></div>
      
      <div className="content">
        <div className="number-container">
          <div className="four-container">
            <div className="four">4</div>
            <div className="planet">
              <div className="circle"></div>
              <div className="ring"></div>
            </div>
          </div>
          <div className="four">4</div>
        </div>
        
        <div className="text-container">
          <h2 className="title">Lost in Space</h2>
          <p className="description">
            The page you're looking for has floated away into deep space.
          </p>
          
        </div>
        
        <button className="home-button" onClick={() => window.location.href = '/'}>
          <span className="button-content">Return to Earth</span>
         
        </button>
      </div>
    </div>
  );
};

export default NotFound;