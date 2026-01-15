import React, { useEffect, useState } from 'react'
import { Button } from '@chakra-ui/react'
import "./UserAnswerListStyle.css"
const UserAnswersList = () => {

    const [contentData,setContentData]=useState([])

    useEffect(()=>{
      (async()=>{
        
       const response = await fetch("http://localhost:8080/api/user/get/answers",{
        method:"GET",
        credentials:"include"
       })

       const data = await response.json()

       console.log(data)

      setContentData(data.message)

      })()
    },[])

   async function deleteAnswer(id){
      console.log(id)

      const response = await fetch(`http://localhost:8080/api/user/delete/answer/${id}`,{
        method:"DELETE",
        credentials:"include"
      })

    setContentData(prev=>prev.filter((a)=>{
      if(a.id!=id){
        return a;
      }
    }))
    }

  return (
    <div style={{marginBottom:"10rem"}}>

<div className="content-list-container">
      <h1 style={{fontSize:"1.5rem",textAlign:"center",marginBottom:"15px"}}>My Answers</h1>
      <div className="content-grid">
        {contentData.map((item) => (
          <div key={item.id} className="content-card">
            <div className="content-header">
            
              <span className="content-date">{item.postedDate}</span>
            </div>
            <p className="content-text">{item.content}</p>
            <div className="content-rating">
              <span style={{color:"black"}}>Rating: </span>
              {[...Array(5)].map((star, index) => (
                <span 
                  key={index} 
                  className={`star ${index < item.rating ? 'filled' : ''}`}
                >
                  ★
                </span>
              ))}
            </div>

            <div style={{width:"100%",display:"flex",justifyContent:"space-between"}}>
                <Button colorPalette="red" padding="10px" onClick={()=>deleteAnswer(item.id)}>Delete</Button>
 
            </div>
          </div>
        ))}
      </div>
    </div>

    </div>
  )
}

export default UserAnswersList