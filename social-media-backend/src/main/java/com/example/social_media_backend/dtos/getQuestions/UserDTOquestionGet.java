package com.example.social_media_backend.dtos.getQuestions;


import com.example.social_media_backend.model.*;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class UserDTOquestionGet {

    private Long id;

    private String username;

    private String email;

    private Set<CATEGORY> categories;

    private Integer Rating = 0;

}
