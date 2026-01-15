package com.example.social_media_backend.services;

import com.example.social_media_backend.dtos.UserSignUPDTO;
import com.example.social_media_backend.exceptions.EmailAlreadyInUseException;
import com.example.social_media_backend.model.UserInfo;
import com.example.social_media_backend.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.nio.CharBuffer;

@Service
public class UserAuthService {

    UserRepository userRepository;

    PasswordEncoder passwordEncoder;

   UserAuthService(UserRepository userRepository,PasswordEncoder passwordEncoder){
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }


    public void registerUser(UserSignUPDTO userSignUPDTO){
        var userExists = userRepository.findByEmail(userSignUPDTO.getEmail());
        if(userExists != null){

            throw new EmailAlreadyInUseException("Email is already in use");

        }

        UserInfo userInfo = UserInfo.builder()
                .username(userSignUPDTO.getUsername())
                .email(userSignUPDTO.getEmail())
                .password(passwordEncoder.encode(CharBuffer.wrap(userSignUPDTO.getPassword())))
                .build();


        userRepository.save(userInfo);
    }

    public boolean loginUser(UserSignUPDTO userSignUPDTO){
       UserInfo userInfo = userRepository.findByEmail(userSignUPDTO.getEmail());
       if(passwordEncoder.matches(CharBuffer.wrap(userSignUPDTO.getPassword()),userInfo.getPassword())){
           return true;
       }else{
           return false;
       }
    }

    public void setProfilePicture(){

    }

}
