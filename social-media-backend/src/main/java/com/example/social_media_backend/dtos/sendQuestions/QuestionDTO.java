package com.example.social_media_backend.dtos.sendQuestions;

import com.example.social_media_backend.model.UserInfo;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@NoArgsConstructor
@AllArgsConstructor
@Data
public class QuestionDTO {


    private Long id;

    private UserInfo userInfo;

    private String content;

    private String category;

    private String githubLink;

}
