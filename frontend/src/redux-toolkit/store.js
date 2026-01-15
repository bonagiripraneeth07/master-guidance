import { configureStore } from "@reduxjs/toolkit";
import  authSlice  from "./ProtectionSlice";
import ProfilePic from "../redux-toolkit/ProfilePicPageProtectionSlice"
import userDetailsSlice from "./UserDetailsSlice";

export const store = configureStore({
    reducer:{
        authSlice:authSlice,
        ProfilePicPageProtectionSlice:ProfilePic,
        userDetailsSlice:userDetailsSlice
    }
})