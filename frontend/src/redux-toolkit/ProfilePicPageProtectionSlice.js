import { createSlice } from "@reduxjs/toolkit";

const intialState = {
    auth : false
}

export const ProfilePicPageProtectionSlice = createSlice({
    name:"ProfilePicPageProtectionSlice",
    initialState:intialState,
    reducers:{
        authPPTrue:(state)=>{
              state.auth = true
        },
        authPPFalse:(state)=>{
            state.auth = false
        }
    }
})

export const {authPPTrue,authPPFalse} = ProfilePicPageProtectionSlice.actions
export default ProfilePicPageProtectionSlice.reducer