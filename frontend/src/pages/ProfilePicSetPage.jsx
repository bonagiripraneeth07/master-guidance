import React, { useState } from 'react'
import "./AuthForm.css"
import DefaultProfilePicture from "../assets/default-avatar-profile-icon-vector-social-media-user-image-182145777.webp"
import PrimaryButton from '../components/PrimaryButton'

const ProfilePicSetPage = () => {

  const [profilePic,setProfilePic] = useState()

   function changeProfilePic(e){
     const file = e.target.files[0]
     const reader = new FileReader()

     reader.onload=()=>{
      setProfilePic(reader.result)
     }

     if(file){
      reader.readAsDataURL(file)
} }

  function submitImage(){
      
  }

  return (
    <div style={{width:"100vw",display:"flex",justifyContent:"center",minHeight:"100vh",alignItems:"center",flexDirection:"column"}} className='profilepicsetPage'>
      <div className="success-message">
      <h1>You have successfully registered</h1>
    </div>
      <div style={{padding:"10px",minHeight:"20rem",width:"20rem",border:"2px solid black",display:"flex",flexDirection:"column",alignItems:"center"}}>
      <div className='imageDiv' style={{minHeight:"15rem",width:"15rem",marginBottom:"1rem"}}>
        {profilePic ? <img src={profilePic} alt="" style={{height:"100%",width:"100%"}}/> : <img src={DefaultProfilePicture} alt="" style={{height:"100%",width:"100%"}}/>}  
        </div>

        <label htmlFor="files" style={{color:"white",cursor:"pointer",fontSize:"1.1rem",backgroundColor:"white",padding:"8px",display:"block",width:"15rem",textAlign:"center",borderRadius:"5px",marginBottom:"20px",color:"black",border:"2px solid black"}}> Add Profile Picture</label>
        <input type="file" id="files" style={{display:"none"}} onChange={changeProfilePic}/>
        

        <PrimaryButton text="SUBMIT" functionToPerform={submitImage}></PrimaryButton>

      </div>
      
    </div>
  )
}

export default ProfilePicSetPage