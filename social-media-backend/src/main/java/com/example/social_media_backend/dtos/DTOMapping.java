package com.example.social_media_backend.dtos;


import com.example.social_media_backend.model.UserInfo;

public class DTOMapping {

    public UserDTO mapUserInfotoUserDTO(UserInfo userInfo){
        UserDTO userDTO = new UserDTO();
        userDTO.setId(userInfo.getId());
        userDTO.setEmail(userInfo.getEmail());
        userDTO.setUsername(userInfo.getUsername());
        userDTO.setPassword(userInfo.getPassword());

        return userDTO;
    }

}
