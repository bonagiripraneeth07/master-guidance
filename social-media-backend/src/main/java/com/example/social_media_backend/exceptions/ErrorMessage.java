package com.example.social_media_backend.exceptions;

public class ErrorMessage extends RuntimeException{

    public ErrorMessage(String message){
        super(message);
    }
}
