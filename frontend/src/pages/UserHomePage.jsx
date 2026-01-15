import React, { useEffect, useState } from 'react'
import LoadingPage from '../pages/LoadingPage.jsx'
import NavBar from '../pageComponents/NavBar.jsx'
import { Outlet } from 'react-router'
import { setUserDetails } from '../redux-toolkit/UserDetailsSlice.js'
import { useDispatch } from 'react-redux'

const UserHomePage = () => {

  const dispatch = useDispatch()

  const [showLoading,setShowLoading] = useState(true)
  const [text,setText] = useState('')

  useEffect(()=>{
    (async()=>{
      const response = await fetch("http://localhost:8080/api/user/get",{
        method:"GET",
        credentials:"include"
      })
      console.log(response)
      if(response.ok){
        const data = await response.json()
        dispatch(setUserDetails(data.message))
        console.log(data)
      //  setText(data.message)
        setShowLoading(false)
      }
    })();
  },[])

  return (
    <>
      {
        showLoading?<div style={{minHeight:"100vh",width:"100vw"}}><LoadingPage></LoadingPage></div>:
       
        <div style={{maxHeight:"100vh",width:"100vw",padding:"20px",overflowY:"hidden"}}>
        <div style={{maxHeight:"95vh",width:"90%",backgroundColor:"whitesmoke",marginInline:"auto",padding:"20px",overflowY:"hidden",borderRadius:"10px",padding:"10px"}}>
           <Outlet></Outlet>
          </div>

         <NavBar></NavBar>
        </div >
          

      }

    </>
  )
}

export default UserHomePage