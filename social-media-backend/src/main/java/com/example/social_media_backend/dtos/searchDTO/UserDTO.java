package com.example.social_media_backend.dtos.searchDTO;

import com.example.social_media_backend.model.CATEGORY;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserDTO {
    private Long id;
    private String name;
    private String email;
    private Set<CATEGORY> categories;
}

