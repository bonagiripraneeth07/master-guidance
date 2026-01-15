import React, { useEffect } from 'react'
import { Outlet } from 'react-router'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router'

const ProtectedRoutes = () => {

    const auth = useSelector(state=>state.authSlice.auth)
    const navigate = useNavigate()

    useEffect(()=>{
      if(auth!=true){
        navigate("/")
      }
    },[])

  return (
  <Outlet></Outlet>
  
    
  )
}

export default ProtectedRoutes