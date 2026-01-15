package com.example.social_media_backend.dtos.toGetUser;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class DTOofQuestion {
    private Long id;
    private String content;
    private String githubLink;

}
