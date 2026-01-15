package com.example.social_media_backend.dtos;

public class JWTNotSecureException extends RuntimeException{

   public JWTNotSecureException(String message){
        super(message);
    }
}
