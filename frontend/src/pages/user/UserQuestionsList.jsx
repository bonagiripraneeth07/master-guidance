import React, { useEffect, useState } from 'react'
import "./UserInfo.css"
import { Button } from '@chakra-ui/react'
import {
    DialogBody,
    DialogCloseTrigger,
    DialogContent,
    DialogHeader,
    DialogRoot,
    DialogTitle,
    DialogTrigger,
  } from "../../components/ui/dialog"
  import { Rating } from "../../components/ui/rating"



const UserQuestionsList = () => {

    const [questionsState,setQuestionsState]=useState([])
    const [value, setValue] = useState()

    useState(()=>{
     console.log(questionsState)
    },[])

  useEffect(()=>{
    (async()=>{
       
        const response = await fetch("http://localhost:8080/api/user/get/user/question",{
            method:"GET",
            credentials:"include"
        })

        if(response.ok){
            const data = await response.json()
            console.log(data)
            setQuestionsState(data.message)
        }
    })()
  },[])

  async function rateAnswer(id){
       

        console.log("inside function "+value)
        console.log("id of answer "+id)

        const response = await fetch(`http://localhost:8080/api/user/rate/answer?id=${id}&rating=${value}`,{
          method:"PATCH",
          credentials:"include"
        })

        if(response.ok){
         /*  setQuestionsState(prev=>prev.map((q)=>{
                 q.answers.map((a)=>{
                  if(a.id == id){
                    a.rating=value;
                  }
                  
                 })
          })) */

                 setQuestionsState((prev) => 
                  prev.map((q) => ({
                    ...q,
                    answers: q.answers.map((a) => 
                      a.id === id ? { ...a, rating: value } : a
                    ),
                  }))
                );

          setValue(0)
        }
  }

  async function DeleteQuestion(id){
    console.log(id)

    const response = await fetch(`http://localhost:8080/api/user/delete/question/${id}`,{
      method:"DELETE",
      credentials:"include"
    })

    if(response.ok){
 
      setQuestionsState(prev=>prev.filter((q)=>{
              if(q.id != id){
                return q
              }
      }))

    }
  }


  return (
    <div style={{padding:"10px",width:"100%",minHeight:"30rem",marginTop:"2rem",backgroundColor:"white",borderRadius:"10px",marginBottom:"2rem"}}>

<h3 style={{textAlign:"center",fontSize:"1.5rem"}}>Your Questions</h3>


<div className="questions-container" style={{marginBottom:"5rem"}}>
  {questionsState.length > 0 && questionsState.map((q, index) => (
    <div key={index} className="question-card">
      <h2 className="question-title">{q.content}</h2>
      <div className="question-details">
        <p><strong>Category:</strong> {q.category}</p>
        <p>
          <strong>Github Link:</strong> 
          {q.githubLink ? (
            <a href={q.githubLink} target="_blank" rel="noopener noreferrer" className="github-link">
              {q.githubLink}
            </a>
          ) : (
            <span className="no-link">Not provided by user</span>
          )}
        </p>
      </div>
      <Button colorPalette="red" padding="10px" marginTop="10px" marginRight="20px" onClick={()=>DeleteQuestion(q.id)}>Delete</Button>
      <DialogRoot size="lg" placement="center" motionPreset="slide-in-bottom">
      <DialogTrigger asChild>
        <Button colorPalette="blue" padding="10px" marginTop="10px">
          View answers
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle color="white" padding="20px">Dialog Title</DialogTitle>
          <DialogCloseTrigger />
        </DialogHeader>
        <DialogBody padding="20px" color="white">
          {
            q.answers.length > 0 ? 
            q.answers.map((a,index)=>{
              return(<div key={index} style={{borderBottom:"1px solid white",padding:"10px"}}>
                <p>Answer <span>{index+1}</span></p>
                <h3 style={{fontSize:"15px",marginTop:"10px",marginBottom:"10px",border:"1px solid gold",padding:"10px"}}>{a.content}</h3>
                
                <p>By <span style={{color:"gold"}}>{a.userInfo.username}</span> posted on <span>{a.postedDate}</span></p>

                <div style={{marginTop:"10px",marginBottom:"10px",width:"100%",display:"flex",justifyContent:"space-between"}}>
                <Rating value={value} onValueChange={(e) => setValue(e.value)} />
                  <Button onClick={()=>rateAnswer(a.id)} padding="10px">Submit rating</Button>
                </div>

              </div>)
            }) : <p style={{textAlign:"center"}}>No answers given for this question</p>
          }
        </DialogBody>
      </DialogContent>
    </DialogRoot>
    </div>
  ))}
</div>

    </div>
  )
}

export default UserQuestionsList