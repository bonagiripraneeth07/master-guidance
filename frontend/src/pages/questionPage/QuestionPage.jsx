import React, { useEffect, useRef, useState } from 'react'
import { Input } from '@chakra-ui/react'
import "../user/UserInfo.css"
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
  import { Textarea } from '@chakra-ui/react'
  import { useSelector } from 'react-redux'


const QuestionPage = () => {

    const [questionsState,setQuestionsState] = useState([])

    const questionRef = useRef()

    const userdata = useSelector(state=>state.userDetailsSlice.user)

    useEffect(()=>{
        (async()=>{
            const response = await fetch("http://localhost:8080/api/user/get/question/category",{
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

   async function submitAnswer(id){
        console.log("id "+id);
        console.log("question answer" +questionRef.current.value)

        const answer = {content:questionRef.current.value}
        
        const response = await fetch(`http://localhost:8080/api/user/set/answer/${id}`,{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify(answer) ,
            credentials:"include"
        })
          console.log(questionsState)
        if(response.ok){
            if(questionsState.length>0){
                /* setQuestionsState(prev=>prev.map((q)=>{
                    if(q.id== id){
                        q.answers.push(answer)
                    }
                })) */
                    questionRef.current.value=""  

    
        const date = new Date()
        const currentDate = `${date.getFullYear()}-${date.getMonth()+1}-${date.getDate()}`
       const answer2 = {
        userInfo:{username:userdata.name},
         content:answer.content,
         postedDate:currentDate
       }
                    setQuestionsState((prev) =>
                        prev.map((q) =>
                          q.id === id
                            ? {
                                ...q,
                                answers: [...q.answers, answer2], // Create a new array with the new answer added
                              }
                            : q // Return unchanged question object for other cases
                        )
                      );
                      
            }
            
        }
    }

  return (
    <div style={{height:"95vh",width:"100%",padding:"10px",overflowY:"scroll"}}>

        <h1 style={{fontSize:"1.5rem",textAlign:"center"}}>Questions according to your field</h1>

        <div style={{width:"100%",padding:"10px",marginTop:"20px"}}>

        <div className="questions-container" style={{marginBottom:"5rem",height:"200vh"}}>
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
      <DialogRoot size="cover" placement="center">
      <DialogTrigger asChild>
        <Button colorPalette="blue" padding="10px" marginTop="10px">
          Answer Question
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle color="white" padding="20px">Answers</DialogTitle>
          <DialogCloseTrigger />
        </DialogHeader>
        <DialogBody padding="20px" color="white" height="50rem" border="2px solid red">
            <div style={{minHeight:"7rem",width:"100%",display:"flex",flexDirection:"column",alignItems:"center"}}>
                <Textarea padding="10px" placeholder='Give your answer' ref={questionRef}></Textarea>
                <Button width="60%" marginTop="10px" onClick={()=>submitAnswer(q.id)}>Submit</Button>
            </div>
            <div style={{padding:"10px",marginTop:"30px",minHeight:"10rem",overflowY:"scroll"}}>
{
            q.answers.length > 0 ? 
            q.answers.map((a,index)=>{
              return(<div key={index} style={{borderBottom:"1px solid white",padding:"10px"}}>
                <p>Answer <span>{index+1}</span></p>
                <h3 style={{fontSize:"15px",marginTop:"10px",marginBottom:"10px"}}>{a.content}</h3>
                
                <p>By <span style={{color:"gold"}}>{a.userInfo.username}</span> posted on <span>{a.postedDate}</span></p>


              </div>)
            }) : <p style={{textAlign:"center"}}>No answers given for this question</p>
          }
            </div>
          
        </DialogBody>
      </DialogContent>
    </DialogRoot>
    </div>
  ))}
</div>

        </div>

    </div>
  )
}

export default QuestionPage