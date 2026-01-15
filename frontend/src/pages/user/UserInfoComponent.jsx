import React, { useEffect, useState } from 'react'
import { Avatar } from '../../components/ui/avatar'
import './UserInfo.css'
import {
  ProgressCircleRing,
  ProgressCircleRoot,
  ProgressCircleValueText,
} from "../../components/ui/progress-circle"
import { useSelector } from 'react-redux'



const UserInfoComponent = () => {
    const userData = {
        name: "sunny",
        profilePicture: "https://images.unsplash.com/photo-1731224365250-0cf29169dd32?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        Bio: "Good morning"
    }

    const userdata = useSelector(state=>state.userDetailsSlice.user)

    const [userRating,setUserRating] = useState()

   /* useEffect(() => {
        //API CALL TO GET USER DATA

        (
            async()=>{
                const response = await fetch("http://localhost:8080/api/auth/info",{
                    method:"GET",
                    credentials:"include"
                })

                if(response.ok){
                    const data = await response.json()
                    console.log(data.message)
                    setUserDataState(data.message)
                }
            }
        )();

       
    }, [])*/

    useEffect(()=>{
        (async()=>{
             const response = await fetch("http://localhost:8080/api/user/get/user/rating",{
                method:"GET",
                credentials:"include"
             })

             if(response.ok){
                const data = await response.json()
                console.log(data)
                setUserRating(data.message)
                console.log(Number(data.message))
             }
        })();
    },[])

    return (
        <div className="user-info-container">
            <div className="user-info-card">
                <div className="avatar-container">
                   
                </div>
                <div className="user-details" style={{display:"flex",justifyContent:"space-evenly",width:"100%"}}>
                    <div style={{padding:"10px"}}>
                    <h2 className="user-name" style={{color:"white"}}>{userdata.id?userdata.name:"USER NAME"}</h2>
                   <p style={{color:"white"}}>{userdata.id?userdata.email:"EMAIL"}</p>
                    </div>
                    <div style={{padding:"15px",display:"flex",flexDirection:"column",alignItems:"center"}}>
                    <ProgressCircleRoot value={userRating?Number(userRating)*20:0} size="xl" colorPalette="green">
                    <ProgressCircleValueText color="white"/>
      <ProgressCircleRing cap="round" color="white"/>
    </ProgressCircleRoot>
    <p style={{color:"white",textAlign:"center",marginTop:"5px"}}>USER RATING</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default UserInfoComponent