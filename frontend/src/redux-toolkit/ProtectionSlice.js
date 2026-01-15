import { createSlice } from "@reduxjs/toolkit";


const intialState = {
    auth : false
}

export const authSlice = createSlice({
    name:"authSlice",
    initialState:intialState,
    reducers:{
        authTrue:(state)=>{
           state.auth = true
        },
        authFalse:(state)=>{
            state.auth = false
        }
    }
})

export const {authTrue,authFalse} = authSlice.actions
export default authSlice.reducer