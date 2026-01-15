  import  { useRef, useState } from 'react';
import './AuthForm.css';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { authTrue } from '../redux-toolkit/ProtectionSlice';


const AuthForm = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch()
  const [isLogin, setIsLogin] = useState(true);
  const [isSignUp, setIsSignup] = useState(false)

  const userLoginDetails = {
    email:"",
    password:""
  }

  const userSignupDetails = {
    username:"",
    email:"",
    password:"",
    conformPassword:""
  }
  
  const userFullName = useRef()
  const userPassword = useRef()
  const userConfirmPassword = useRef()
  const userEmail = useRef()
  

  function submitLoginData(){

    userLoginDetails.email=userEmail.current.value
    userLoginDetails.password=userPassword.current.value

    console.log(userLoginDetails)

    LoginUser(userLoginDetails.email,userLoginDetails.password)
  }

  async function LoginUser(email,password){
    const response = await fetch("http://localhost:8080/api/auth/login",{
           method:"POST",
           headers:{
            'Content-Type':'application/json'
           },
         credentials:'include',
         body:JSON.stringify({
            email:email,
            password:password
         })
    })
 if(response.ok){
    dispatch(authTrue())
    userEmail.current.value=""
    userPassword.current.value=""
    navigate("/user/home/chats")
 }
    
  }

  function submitSignupData(){

    userSignupDetails.username=userFullName.current.value
    userSignupDetails.email=userEmail.current.value
    userSignupDetails.password=userPassword.current.value
    userSignupDetails.conformPassword=userConfirmPassword.current.value
       
    console.log(userSignupDetails)

    if(userSignupDetails.password === userSignupDetails.conformPassword){
              SignUpUser(userSignupDetails.username,userSignupDetails.email,userSignupDetails.password)
    }

  }

  async function SignUpUser(username,email,password){
      const response = await fetch("http://localhost:8080/api/auth/signup",{
        method:"POST",
        headers:{
            'Content-Type':'application/json'
            },
        credentials:'include',
        body:JSON.stringify({
            username:username,
            email:email,
            password:password
        })
      })

    //  const data = await response.json()
      console.log(response.status)

      dispatch(authTrue())

      userFullName.current.value =""
      userEmail.current.value=""
      userPassword.current.value=""
      userConfirmPassword.current.value=""

      userSignupDetails.username=""
      userSignupDetails.email=""
      userSignupDetails.password=""
      userSignupDetails.conformPassword=""

         navigate("/user/home/chats")

      /* setTimeout(() => {

       
        navigate("/register/profilepic")
                
      }, 2000); */

      
  }


  return (
    <div className="auth-container">
         <div className="auth-box">
        <div className="toggle-container">
          <button
            className={`toggle-btn ${isLogin ? 'active' : ''}`}
            onClick={() => {
                setIsLogin(true)
                setIsSignup(false)
            }}
          >
            Login
          </button>
          <button
            className={`toggle-btn ${!isLogin ? 'active' : ''}`}
            onClick={() => {
                setIsLogin(false)
                setIsSignup(true)
            }}
          >
            Sign Up
          </button>
        </div>

        <div className="form-container">
          <div  className={`form ${isLogin ? 'login' : 'signup'}`}>
            <h2>{isLogin ? 'Welcome Back!' : 'Create Account'}</h2>
            
            <div className={`form-group ${!isLogin ? 'slide-in' : 'slide-out'}`}>
              {!isLogin && (
                <div className="input-group">
                  <input
                    type="text"
                    name="name"
                    ref={userFullName}
                    required
                    placeholder=" "
                  />
                  <label>Full Name</label>
                  <span className="input-highlight"></span>
                </div>
              )}
            </div>

            <div className="input-group">
              <input
                type="email"
                name="email"
                ref={userEmail}
                required
                placeholder=" "
              />
              <label>Email</label>
              <span className="input-highlight"></span>
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                ref={userPassword}
                required
                placeholder=" "
              />
              <label>Password</label>
              <span className="input-highlight"></span>
            </div>

            {!isLogin && (
              <div className={`form-group ${!isLogin ? 'slide-in' : 'slide-out'}`}>
                <div className="input-group">
                  <input
                    type="password"
                    name="confirmPassword"
                    ref={userConfirmPassword}
                    required
                    placeholder=" "
                  />
                  <label>Confirm Password</label>
                  <span className="input-highlight"></span>
                </div>
              </div>
            )}



            {isLogin && (
              <div className="forgot-password">
                <a href="#reset">Forgot Password?</a>
              </div>
            )}

            <button type="submit" className="submit-btn" onClick={submitLoginData} style={{display:`${isSignUp ? "none":"block"}`}}>
             Login
            </button>

            <button type="submit" className="submit-btn" onClick={submitSignupData} style={{display:`${isLogin ? "none":"block"}`}}>
              Sign up
            </button>

            
          </div>
        </div>
      </div> 
     
    </div>
  );
};

export default AuthForm; 




