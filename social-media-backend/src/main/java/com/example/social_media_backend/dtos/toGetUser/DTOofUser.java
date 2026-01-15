package com.example.social_media_backend.dtos.toGetUser;

import com.example.social_media_backend.model.CATEGORY;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.Set;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DTOofUser {
    private Long id;
    private String name;
    private String email;
    private String bio;
    private String qualification;
    private Set<CATEGORY> categories;

    private List<DTOofQuestion> questions;
}
