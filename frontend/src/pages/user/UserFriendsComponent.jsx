import React, { useEffect, useRef, useState } from "react";
import { Input } from "@chakra-ui/react";
import { Button } from "@chakra-ui/react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { setUserBio,setUserCategories,setUserQualification,addUserCategories ,removeUserCategory} from '../../redux-toolkit/UserDetailsSlice'

const UserFriendsComponent = () => {

  const user_categories = [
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

  const userBioRef = useRef();
  const userQualificationRef = useRef();

  const [editCategoriesState,setEditCategoriesState]=useState(false)

  const [qualificationInputState,setQualificationInputState]=useState("")
  const [bioInputState,setBioInputState]=useState("")
  const [changeColorForParticularColorsState,setChangeColorForParticularColors] = useState([])

  
  const userData = useSelector(state=>state.userDetailsSlice.user)
  const dispatch = useDispatch()

  useEffect(() => {
    console.log(userData)
    if(userData.qualification){
      setQualificationInputState(userData.qualification)
    }
    if(userData.bio){
      setBioInputState(userData.bio)
    }
  }, []);

  async function changeUserQualifications() {
    const userQualification = userQualificationRef.current.value;
 console.log(userQualification)
    const response = await fetch(
      `http://localhost:8080/api/user/set/qualification/${userQualification}`,
      {
        method: "POST",
        credentials: "include",
      }
    );

    if (response.ok) {
      dispatch(setUserQualification(userQualification))
      setQualificationInputState(userQualification)
      console.log("qualification changed sunny!");
    }
  }

  function changeColorForSelectedCategories(category){
    console.log(changeColorForParticularColorsState)
    if(changeColorForParticularColorsState.includes(category)){
      console.log("includes")
      const newArray = changeColorForParticularColorsState.filter((c)=>{
        if(c!=category){
          return c
        }
      })

      console.log(newArray)

      setChangeColorForParticularColors((prev)=>newArray)

      return
    }
   console.log(category)
    setChangeColorForParticularColors((prev)=>[...prev,category])
  }

  async function changeUserBio() {
    const userBio = userBioRef.current.value;
  console.log(userBio)
    const response = await fetch(
      `http://localhost:8080/api/user/set/bio/${userBio}`,
      {
        method: "POST",
        credentials: "include",
      }
    );

    if (response.ok) {
      dispatch(setUserBio(userBio))
      setBioInputState(userBio)
      console.log("BIO changed sunny!");
    }
  }

  async function selectCategories(){
    console.log("IN SUBMISSION")
    console.log(changeColorForParticularColorsState)

    const response = await fetch("http://localhost:8080/api/user/set/categories",{
      method:"POST",
      headers:{
        'Content-Type':'application/json'
      },
      body:JSON.stringify(changeColorForParticularColorsState),
      credentials:"include"
    })

    if(response.ok){
     dispatch(setUserCategories(changeColorForParticularColorsState)) 
    }
  }

  function changeColorForSelectedCategoriesForEdit(category){
    
    if(userData.categories.includes(category)){
          dispatch(removeUserCategory(category))

    }else{
      dispatch(addUserCategories(category))
    }
  }


  async function editUserCategories(){
    /* console.log("ORIGINAL ONES "+changeColorForParticularColorsState)
  const categories =  changeColorForParticularColorsState.filter((c)=>{
      return !userData.categories.includes(c)
    })

    if(categories.length>0){
        
   console.log("AFTER EDITED "+categories) */

   console.log(userData.categories)

    const response = await fetch("http://localhost:8080/api/user/add/categories",{
     method:"PATCH",
     headers:{
       'Content-Type':'application/json'
     },
     body:JSON.stringify(userData.categories), 
     credentials:"include"
   })

    setEditCategoriesState(false)

  }

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "2rem",
        marginTop: "2rem",
      }}
    >
      <div
        style={{
          width: "100%",
         
        }}
      >

        <div style={{width:"100%",padding:"10px", display: "flex",justifyContent: "center", gap: "2rem",}}>
        <div
          style={{
            padding: "10px",
            width: "40%",
            backgroundColor: "white",
            borderRadius: "10px",
            padding: "10px",
          }}
        >
          <p style={{ textAlign: "center" }}>Your Qualifications</p>

          <Input
            marginTop="10px"
            padding="5px"
            placeholder="Enter your qualifications here"
            ref={userQualificationRef}
            value={qualificationInputState}
            onChange={(e) => setQualificationInputState(e.target.value)}
          ></Input>

          <Button
            colorPalette="blue"
            padding="10px"
            marginTop="10px"
            onClick={changeUserQualifications}
          >
            Save
          </Button>
        </div>

        <div
          style={{
            padding: "10px",
            width: "40%",
            backgroundColor: "white",
            borderRadius: "10px",
            padding: "10px",
          }}
        >
          <p style={{ textAlign: "center" }}>Your Bio</p>
          <Input
            marginTop="10px"
            padding="5px"
            placeholder="Enter your bio here"
            ref={userBioRef}
            value={bioInputState}
            onChange={(e) => setBioInputState(e.target.value)}
          ></Input>

          <Button
            colorPalette="blue"
            padding="10px"
            marginTop="10px"
            onClick={changeUserBio}
          >
            Save
          </Button>
        </div>

        </div>
       
       <div style={{width:"100%",padding:"10px", backgroundColor: "white", borderRadius: "10px"}}>

        {userData.categories==null?<div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:"1rem"}}><div style={{textAlign:"center",marginBottom:"10px"}}>Select below field in which you are expert or seeking help</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:"20px",justifyContent:"center"}}>{user_categories.map((c,index)=>{
      return(<Button key={index} style={{padding:"5px",height:"3rem"}}  variant="surface"  backgroundColor={ changeColorForParticularColorsState.includes(c.category)?"green":"#FF6962"} onClick={()=>changeColorForSelectedCategories(c.category)}>{c.category}</Button>)
    })}</div>
    <Button colorScheme="dark" colorPalette="blue" padding="10px" marginInline="auto" width="8rem" onClick={selectCategories}>Select</Button></div>:
    <div style={{display:"flex",flexDirection:"column",alignItems:"center"}}>
    {
      editCategoriesState?<div style={{width:"100%",display:"flex",flexDirection:"column",alignItems:"center"}}>
          <div style={{display:"flex",flexWrap:"wrap",gap:"20px",justifyContent:"center"}}>{user_categories.map((c,index)=>{
      return(<Button key={index} style={{padding:"5px",height:"3rem"}}  variant="surface"  backgroundColor={(userData.categories.includes(c.category))?"green":"#FF6962"} onClick={()=>changeColorForSelectedCategoriesForEdit(c.category)}>{c.category}</Button>)
    })}</div>

         <Button  colorScheme="dark" colorPalette="blue" padding="10px" marginInline="auto" width="8rem" marginTop="15px" onClick={editUserCategories}>Save</Button>
         </div>:<div style={{width:"100%",display:"flex",flexDirection:"column",alignItems:"center"}} > <div style={{display:"flex",gap:"1rem"}}>
      {
        userData.categories.map((c,index)=>{
          console.log(c)
          return((<Button key={index} style={{padding:"5px",height:"3rem"}} backgroundColor="#FF6962" variant="surface" marginTop="10px">{c}</Button>))
        })
      }
          </div>
           <Button colorScheme="dark" colorPalette="blue" padding="10px" marginInline="auto" width="8rem" marginTop="15px" onClick={()=>setEditCategoriesState(true)}>Edit</Button>
          </div>
    }
    
    </div> 
    
    
    }
       </div>

       
      </div>

  
    </div>
  );
};

export default UserFriendsComponent;
