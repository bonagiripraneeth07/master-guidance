import React, { useState, useEffect } from 'react';
import ImageOne from "../assets/nerdy-boy-using-smartphone-with-social-media-emoji-cartoon-style-isolated-white-background_1308-50476.avif"
import './LandingPage.css';
import Toast from '../components/Toast';
import PrimaryButton from '../components/PrimaryButton';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { authTrue } from '../redux-toolkit/ProtectionSlice';

const LandingPage = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [darkMode, setDarkMode] = useState(false);
  const [showToast,setShowToast] = useState(false)

  useEffect(()=>{
    
    (async()=>{
     
        const response = await fetch("http://localhost:8080/api/auth/check",
          {
            method:"GET",
            credentials:"include"
          }
        )
      
        console.log(response)
        if(response.status === 401){
          console.log("user not authorized")
        }
        if(response.ok){
  
          const data = await response.json()
          console.log(data)
           
        if(data.message="auth"){
          dispatch(authTrue())
          navigate("/user/home/chats")
        }
        }
  
    })();
  },[])

  useEffect(() => {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkMode(prefersDark);
  }, []);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };
  
  const navigateToLoginPage = () =>{
     navigate("/login")
  }

  return (

    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <header>
        <nav>
          <div className="logo" >Master Guidance</div>
          <div className="nav-links"> 
            <a href="#features">Features</a>
        
            <PrimaryButton text="Login/Signup" functionToPerform={() => {navigate("/login")}}></PrimaryButton>
            <button className="theme-toggle" onClick={toggleTheme}>
              {darkMode ? '☀️' : '🌙'}
            </button>
            
          </div>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <h1>Get Guidance From Experts</h1>
            <p>Master guidance is a platform for people who want Guidance in feilds like programming, mathematics, health and fitness, mental wellbeing etc.</p>
            <div className="cta-buttons">
              <button className="primary-btn" onClick={()=>{navigate("/login")}}>Get Started</button>
          {/*     <button className="secondary-btn">Learn More</button> */}
            </div>
          </div>
          <div className="hero-image">
            <div className="image-placeholder">
              {/* Replace with your actual hero image */}
              <img src={ImageOne} alt="Image not found" />
            </div>
          </div>
        </section>

        <section id="features" className="features">
          <h2>Features</h2>
          <div className="feature-grid">
            <div className="feature-card">
              <span className="feature-icon">📱</span>
              <h3>Real-time Chat</h3>
              <p>Connect instantly with people in same working field around the globe.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🎯</span>
              <h3>Ask question and get answer</h3>
              <p>Share your doubts and get answers for them from experts.</p>
            </div>
            <div className="feature-card">
              <span className="feature-icon">🔒</span>
              <h3></h3>
              <p>Create and join private communities.</p>
            </div>
           {/*  <div className="feature-card">
              <span className="feature-icon">📍</span>
              <h3>Location Sharing</h3>
              <p>Share your location with trusted friends.</p>
            </div> */}
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-content">
          <div className="footer-section">
            <h4>Company</h4>
            <a href="#about">About Us</a>
            <a href="#careers">Careers</a>
            <a href="#press">Press</a>
          </div>
          <div className="footer-section">
            <h4>Resources</h4>
            <a href="#blog">Blog</a>
            <a href="#help">Help Center</a>
            <a href="#guidelines">Guidelines</a>
          </div>
          <div className="footer-section">
            <h4>Legal</h4>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#cookies">Cookies</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 SocialApp. All rights reserved.</p>
        </div>
        {showToast && <Toast message="This is a toast notification!" onClose={handleCloseToast} />}
      </footer>
    </div>
  );
};

export default LandingPage;