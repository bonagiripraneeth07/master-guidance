package com.example.social_media_backend.mapper;

import com.example.social_media_backend.dtos.UserDTO;
import com.example.social_media_backend.model.UserInfo;

public class UserInfoMapper {

    public static UserInfo mapper(UserDTO userDTO){
        return new UserInfo();
}
}
