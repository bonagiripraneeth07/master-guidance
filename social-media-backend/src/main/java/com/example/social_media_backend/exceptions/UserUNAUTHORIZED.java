package com.example.social_media_backend.exceptions;

public class UserUNAUTHORIZED extends RuntimeException{

    public UserUNAUTHORIZED(String message){

        super(message);
    }
}
