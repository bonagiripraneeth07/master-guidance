import React, { useRef, useState } from 'react'
import {Avatar} from "../components/ui/avatar"
import { Input } from '@chakra-ui/react'
import { Button } from '@chakra-ui/react'
import { IoSend } from "react-icons/io5";
import LoadingPage from "./LoadingPage"
import { useEffect } from 'react';
import {
  DialogActionTrigger,
  DialogBody,
  DialogCloseTrigger,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogRoot,
  DialogTitle,
  DialogTrigger,
} from "../components/ui/dialog"
import {over} from "stompjs"
import SockJS from 'sockjs-client';
import { useSelector } from 'react-redux';

var stompClient = null;
const UserMessagePage = () => {

  const categories = [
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

  const userChatData = [
    {
      name:"sunny",
      group:false,
      active:false,
      last_message:"okay bye",
      user_profile_picture:"https://images.unsplash.com/photo-1731224365250-0cf29169dd32?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      name:"sunny",
      group:false,
      active:true,
      last_message:"okay bye",
      user_profile_picture:"https://images.unsplash.com/photo-1728963606465-590b0c43dc5a?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      name:"joe",
      group:false,
      active:true,
      last_message:"okay bye",
      user_profile_picture:"https://images.unsplash.com/photo-1731493710740-136a5ce91c57?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      name:"joe",
      group:false,
      active:false,
      last_message:"okay bye",
      user_profile_picture:"https://images.unsplash.com/photo-1731224365250-0cf29169dd32?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      name:"AutoBots",
      group:true,
      active:true,
      last_message:"okay bye",
      user_profile_picture:"https://images.unsplash.com/photo-1731224365250-0cf29169dd32?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },{
      name:"sunny",
      group:false,
      active:true,
      last_message:"okay bye",
      user_profile_picture:"https://images.unsplash.com/photo-1731224365250-0cf29169dd32?q=80&w=1926&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
  ]

  const groupchat_Data = [
    {
    
      messageData:[
        {
          date:"11-11-2024",
          messages:[
            {message:"hello",
              sender:"ravi",
              time:"10:00 P.M"
            },
            {message:"hello",
              sender:"sunny",
              time:"10:10 P.M"
            },
            {message:"how are you  fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff fjdskajfkadsfljdsfffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff",
              sender:"joe",
              time:"10:20 P.M"
            },{message:"how are you",
              sender:"me",
              time:"10:25 P.M"
            }
          ]
        },
        {
          date:"12-11-2024",
          messages:[
            {message:"hello",
              sender:"ravi",
              time:"9:00 A.M"
            },
            {message:"hello",
              sender:"sunny",
              time:"5:10 P.M"
            },
            {message:"how are you",
              sender:"joe",
              time:"10:00 P.M"
            },{message:"how are you",
              sender:"me",
              time:"10:55 P.M"
            }
          ]
        },{
          date:"14-11-2024",
          messages:[
            {message:"hello",
              sender:"ravi",
              time:"10:00 P.M"
            },
            {message:"hello",
              sender:"sunny",
              time:"10:10 P.M"
            },
            {message:"how are you",
              sender:"joe",
              time:"10:20 P.M"
            },{message:"how are you",
              sender:"me",
              time:"10:25 P.M"
            }
          ]
        },
        {
          date:"15-11-2024",
          messages:[
            {message:"hello",
              sender:"ravi",
              time:"10:00 P.M"
            },
            {message:"hello",
              sender:"sunny",
              time:"10:10 P.M"
            },
            {message:"how are you",
              sender:"joe",
              time:"10:20 P.M"
            },{message:"how are you",
              sender:"me",
              time:"10:25 P.M"
            }
          ]
        }
      ]
    }
  ]

  const messagesData = [

    {
      date:"11-11-2024",
      messages:[
        {message:"hello",
          sender:"me",
          time:"10:00 P.M"
        },
        {message:"hello",
          sender:"other",
          time:"10:10 P.M"
        },
        {message:"how are you",
          sender:"me",
          time:"10:20 P.M"
        }
      ]
      
    },
    {
      date:"12-11-2024",
      messages:[
        {message:"good how are you",
          date:"12-11-2024",
          sender:"other",
          time:"6:40 A.M"
        },
        {message:"good",
          date:"12-11-2024",
          sender:"me",
          time:"8:20 A.M"
        }
      ]
    },
    {
      date:"13-11-2024",
      messages:[
        {message:"had lunch",
          sender:"other",
          time:"9:20 A.M"
        },
        {message:"yes",
          sender:"me",
          time:"10:50 A.M"
        }
      ]
    },
    {
      date:"14-11-2024",
        messages:[
            {message:"what are you doing",
             sender:"other",
            time:"11:45 A.M"
             }
            ]
     },
     {
      date:"15-11-2024",
      messages:[
        {message:"eating",
          sender:"me",
          time:"10:30 A.M"
        },
        {message:"okay",
          sender:"other",
          time:"10:50 A.M"
        }
      ]
    }
  ]

  const user = useSelector(state=>state.userDetailsSlice.user)

  function setDate(date){

     const date1 = new Date()
     const today_date = `${date1.getDate()}-${date1.getMonth()+1}-${date1.getFullYear()}`
     const yesterday_date = `${date1.getDate()-1}-${date1.getMonth()+1}-${date1.getFullYear()}`

    if(date==today_date){
      return "Today"
}else if(yesterday_date==date)
{
return "Yesterday"
}
else{
return date
}
  }

 /*  useEffect(()=>{
      setGroupMessageState(groupchat_Data)
  },[]) */

 

  const [singleMessageState,setSingleMessageState] = useState([])

  const [groupMessageState,setGroupMessageState] = useState([])

  const [chatLoading,setChatLoading] = useState(false)

 const messageInput = useRef()

  const [open, setOpen] = useState(false)

 
  const [categoryPage,setCategoryPage] = useState("")


  useEffect(()=>{
    if(categoryPage!=""){
      setChatLoading(true)

 

      setTimeout(()=>{
       setChatLoading(false)
      },2000)
    }
       
  },[categoryPage])

  useEffect(()=>{
    (async()=>{
      const response = await fetch(`http://localhost:8080/api/user/messages/get/${categoryPage}`,{
        method:"GET",
        credentials:"include"
      })
    if(response.ok){
      const data = await response.json()
      setGroupMessageState(data.message)
      console.log(data)
    }
      
     })();
  },[categoryPage])

  useEffect(()=>{
     selectCategory()
  },[])

  async function sendMessage(){
    console.log(messageInput.current.value) 

    const now = new Date();

    console.log(now.getDate())
    console.log(now.getFullYear())
    console.log(now.getMonth()+1)
    const month = now.getMonth()+1
 const date = now.getDate()+"-"+month+"-"+now.getFullYear()
    console.log("date is "+date)

    const message = {
      sender:user.name,
      message:messageInput.current.value,
      category:categoryPage,
      date:date
    }

    console.log(message)

    stompClient.send("/app/message",{},JSON.stringify(message))

   /*  setGroupMessageState(prev=>prev.forEach((o)=>{
      if(o.date==message.date){
        o.messages.push(message)
      }else{
        prev.push({
          date:message.date,
          messages:[
            {
              message:message.message,
              sender:message.sender
            }
          ]
        })
      }
    })) */

     /*  setGroupMessageState(prev => {
        // Find if the message date already exists
        const existingDateIndex = prev.findIndex(o => o.date === message.date);
        
        if (existingDateIndex !== -1) {
          // If the date exists, update the messages for that date
          const updatedState = [...prev];
          updatedState[existingDateIndex].messages.push({
            message: message.message,
            sender: message.sender
          });
          return updatedState;
        } else {
          // If the date doesn't exist, add a new entry
          return [
            ...prev,
            {
              date: message.date,
              messages: [{
                message: message.message,
                sender: message.sender
              }]
            }
          ];
        }
      }); */

    messageInput.current.value=""
  }

 /* {
    date:"15-11-2024",
    messages:[
      {message:"eating",
        sender:"me",
        time:"10:30 A.M"
      },
      {message:"okay",
        sender:"other",
        time:"10:50 A.M"
      }
    ]
  }*/

  function selectCategory(){
    let Sock = new SockJS("http://localhost:8080/ws")
    stompClient = over(Sock)
    stompClient.connect({},onConnect,onError)
    
  }

  function onConnect(){
    console.log("WEB SOCKET CONNECTION ESTABLISHED SUNNY")
    stompClient.subscribe(`/chat/BACKEND`,onMessageReceived)
  }

  function onMessageReceived(payload){
     console.log("MESSAGES RECEIVED")
     let message = JSON.parse(payload.body) 
     console.log(message)
     setGroupMessageState(prev => {
      // Find if the message date already exists
      const existingDateIndex = prev.findIndex(o => o.date === message.date);
      
      if (existingDateIndex !== -1) {
        // If the date exists, update the messages for that date
        const updatedState = [...prev];
        updatedState[existingDateIndex].messages.push({
          message: message.message,
          sender: message.sender
        });
        return updatedState;
      } else {
        // If the date doesn't exist, add a new entry
        return [
          ...prev,
          {
            date: message.date,
            messages: [{
              message: message.message,
              sender: message.sender
            }]
          }
        ];
      }
    });

  }

  function onError(){
    console.log("WEBSOCKET ERROR SUNNY")
  }

  return (
    <div style={{height:"100%"}}>



 <div style={{minHeight:"20vh",width:"100%",display:"flex",gap:"2rem",alignItems:"center"}}>
 <h2 style={{fontSize:"3rem",fontWeight:"900",padding:"10px"}}>CHATS </h2>

<div style={{height:"100%",padding:"10px",display:"flex",flexWrap:"wrap"}}>
  {
    categories.map((c,index)=>{
      return(<Button key={index} style={{padding:"10px",margin:"5px",backgroundColor:`${c.category==categoryPage?"black":"white"}`,color:`${c.category==categoryPage?"white":"black"}`}} onClick={()=>setCategoryPage(c.category)}>{c.category}</Button>)
    })
  }
</div>
 </div>



<div style={{height:"70vh",width:"80%",backgroundColor:"beige",overflowX:"hidden",marginInline:"auto"}}>

{
  chatLoading?<LoadingPage></LoadingPage>: <div style={{display:"flex",height:"70vh",width:"100%",overflowX:"hidden",backgroundColor:"beige",flexDirection:"column",justifyContent:"space-between"}}>
  <div style={{height:"4rem",width:"100%",backgroundColor:"white",display:"flex",gap:"20px",alignItems:"center",padding:"10px"}}>
      {categoryPage}
  </div>

  <div style={{minHeight:"20rem",width:"100%",display:"flex",flexDirection:"column",justifyContent:"space-between",overflowX:"hidden"}}>
    <div style={{minHeight:"15rem",width:"100%",overflowY:"scroll",display:"flex",flexDirection:"column",padding:"10px",overflowX:"hidden"}}>
        {
          categoryPage =="" ? <div style={{textAlign:"center",fontSize:"2rem",fontWeight:"800"}}>Choose your required chat</div>: 
         groupMessageState.length>0&& groupMessageState.map((unit,index)=>{
              
            return (<div key={index} style={{marginTop:"2rem",display:"flex",flexDirection:"column"}}>

{/* {
          date:"11-11-2024",
          messages:[
            {message:"hello",
              sender:"ravi",
              time:"10:00 P.M"
            },
            {message:"hello",
              sender:"sunny",
              time:"10:10 P.M"
            },
            {message:"how are you",
              sender:"joe",
              time:"10:20 P.M"
            },{message:"how are you",
              sender:"me",
              time:"10:25 P.M"
            }
          ]
        }, */}

              <h3 style={{height:"1.5rem",width:"100%",color:"black",backgroundColor:"beige",textAlign:"center"}}>
               {

               setDate(unit.date)
              
              }
              </h3>
               <div style={{display:"flex",flexDirection:"column"}}>
                 {
         
                 unit.messages.map((message,index)=>{
                   return(<div style={{alignSelf:`${message.sender==user.name?"end":"start"}`,padding:"10px",width:"60%",backgroundColor:`${message.sender==user.name?"white":"#FFB290"}`,color:"black",marginTop:"15px",borderRadius:"20px"}} key={index}>
                     <p>{message.message}</p>
                     <p style={{fontSize:"11px",position:"relative",left:"80%",backgroundColor:`${message.sender==user.name?"#FFB290":"white"}`,padding:"5px",width:"fit-content",borderRadius:"5px"}}> {message.sender}</p>
                   </div>)
                 })

                }
               </div>
              </div>)
          })
        } 
    </div>
  {
    categoryPage!=""&&<div style={{height:"5rem",width:"100%",display:"flex",justifyContent:"center",alignItems:"center",gap:"10px",marginBottom:"5rem"}}>
    <Input width="40rem" ref={messageInput} padding="5px"></Input>
    <Button width="6rem" onClick={sendMessage}><IoSend /></Button>
  </div>
  } 
  </div>
</div>
}

</div>



</div>


  )
}

export default UserMessagePage