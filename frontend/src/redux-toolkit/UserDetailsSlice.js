import { createSlice } from "@reduxjs/toolkit";

const initialUserState = {
    user:{
        id:null,
        name:"",
        qualification:"",
        questions:[],
        email:"",
        categories:[],
        bio:""
    }
}

export const userDetailsSlice = createSlice({
    name:"userDetailsSlice",
    initialState:initialUserState,
    reducers:{
        setUserDetails:(state,action)=>{
         state.user=action.payload
        },
        setUserCategories:(state,action)=>{
            state.user.categories=action.payload
        },
        setUserBio:(state,action)=>{
            state.user.bio=action.payload 
        },
        setUserQualification:(state,action)=>{
            state.user.qualification=action.payload
        },
        addUserCategories:(state,action)=>{
            state.user.categories.push(action.payload)
        },
        removeUserCategory:(state,action)=>{
            let index = state.user.categories.findIndex((c)=>{
               return c == action.payload
            })

            state.user.categories.splice(index,1)
        }
    }
})

export const {setUserDetails,setUserCategories,setUserBio,setUserQualification,addUserCategories,removeUserCategory} = userDetailsSlice.actions
export default userDetailsSlice.reducer