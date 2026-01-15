import React, { useRef, useState } from 'react'
import { Textarea } from '@chakra-ui/react'

import { Input } from '@chakra-ui/react'
import { Button } from '@chakra-ui/react'
import {
  FileUploadDropzone,
  FileUploadList,
  FileUploadRoot,
} from "../../components/ui/file-upload"


import { useSelector } from 'react-redux'
import { useDispatch } from 'react-redux'

const AskQuestionCompoenet = () => {

  const button_categories = [
    {
      category: "HEALTH",
    },
    {
      category: "FITNESS",
    },
    {
      category: "COOKING",
    },
    {
      category: "BACKEND",
    },
    {
      category: "FRONTEND",
    },
    {
      category: "APPDEVELOPMENT",
    },
    {
      category: "MATHS",
    },
    {
      category: "BIOLOGY",
    },
    {
      category: "MACHINELEARNING",
    },
    {
      category: "DEEPLEARNING",
    },
    {
      category: "STOCKMARKETING",
    },
  ];
   
  
  const selectedQuestionRef = useRef({
    content:"",
    githubLink:"",
    category:""
  })

  const userData = useSelector(state=>state.userDetailsSlice.user)
  const dispatch = useDispatch()

  const gitHubLinkRef = useRef()

  const questionTextAreaRef = useRef()

  const [inputForUser,setInputForUser] = useState("")

  const [selectedCategoryColor,setSeletedCategoryColor] = useState("")

  const [files, setFiles] = useState([]);


  const handleFileUpload = (newFiles) => {
    console.log("file accepted sunny")
    setFiles((prevFiles) => [...prevFiles,newFiles]);
  };


  const handleFileRemove = (file) => {
    console.log("file added sunny")
    setFiles(prev=>prev.push(file))
    console.log(files)
  //  setFiles((prevFiles) => prevFiles.filter((file) => file !== fileToRemove));
  };

  function selectQuestionCategory(categoryName){
    selectedQuestionRef.current.category=categoryName;
   setSeletedCategoryColor(categoryName)

   console.log(categoryName)

   if(categoryName=="BACKEND" || categoryName=="FRONTEND" || categoryName=="MACHINELEARNING" || categoryName=="DEEPLEARNING" || categoryName=="APPDEVELOPMENT"){
    setInputForUser("CODING")
   }
   else if(categoryName=="HEALTH" || categoryName=="FITNESS"){
    setInputForUser("FITNESS")
   }else{
    setInputForUser("OTHER")
   }

   
  }


  function displayUserInput(){

    if(inputForUser=="CODING"){

      return (
        <div style={{width:"90%",display:"flex",flexDirection:"column",alignItems:"center"}}><Input placeholder='Enter your Github repository Link' width="30rem" marginTop="2rem" padding="7px" display="block" ref={gitHubLinkRef}></Input>
           <p style={{fontSize:"15px",marginTop:"10px"}}>Push your working Folder into Github Repository and make it public and share link of that here so that others can understand more about your problem and can provide better solution. Remember this is optional and do not share sensitive information</p></div>
       )
    }else if(inputForUser=="FITNESS"){
     
    }else{
     
    }
  
  }

 async function submitQuestion(){
      if(inputForUser=="CODING"){
        selectedQuestionRef.current.githubLink=gitHubLinkRef.current.value;
      }
      selectedQuestionRef.current.content=questionTextAreaRef.current.value 

          console.log(selectedQuestionRef.current)

    /*  const response = await fetch("http://localhost:8080/api/user/set/question",{
        method:"POST",
        headers:{
          'Content-Type':'application/json'
        },
         credentials:"include",
        body:JSON.stringify(selectedQuestionRef.current)
       
      })

      if(response.ok){
        console.log("question posted")
        questionTextAreaRef.current.value = "";
        gitHubLinkRef.current.value="";
        setSeletedCategoryColor("")

        selectedQuestionRef.current.content=""
        selectedQuestionRef.current.githubLink=""
        selectedQuestionRef.current.category=""
      }*/


  }

  return (
    <div style={{padding:"10px",marginTop:"2rem",fontSize:"1.5rem",display:"flex",flexDirection:"column",alignItems:"center",backgroundColor:"white",borderRadius:"10px"}}>

       <h3 style={{textAlign:"center"}}>Ask Question</h3>

       <Textarea width="70%" marginTop="2rem" padding="10px" ref={questionTextAreaRef}></Textarea>

       <div style={{display:"flex",flexWrap:"nowrap",height:"8rem",flexDirection:"column",marginTop:"1.5rem"}}>
        <h3 style={{textAlign:"center"}}>Select one field which your question is related to</h3>
        <div style={{display:"flex",gap:"10px",marginTop:"10px",flexWrap:"wrap"}}>
          {
         button_categories.map((c,index)=>{
          return(
            <Button variant="surface" padding="5px" minWidth="5rem" display="block" backgroundColor={selectedCategoryColor==c.category?"green":"#FF6962"} color="white" value={c.category} onClick={()=>selectQuestionCategory(c.category)} key={index}>{c.category}</Button>

          )
         })
          }
      
        </div>
    
       </div>  
     
       {
        displayUserInput()
       }


       <Button variant="surface" marginBottom="10rem" padding="10px" marginTop="2rem" onClick={submitQuestion} >Submit Question</Button>

    </div>
  )
}

export default AskQuestionCompoenet