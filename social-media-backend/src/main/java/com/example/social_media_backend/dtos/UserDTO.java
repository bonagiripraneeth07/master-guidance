package com.example.social_media_backend.dtos;

import com.example.social_media_backend.model.CATEGORY;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserDTO {

    private Long id;

    private String username;
    private String password;
    private Long groupId;
    private String email;

    private Set<CATEGORY> categories;


}
