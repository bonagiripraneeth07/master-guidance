package com.example.social_media_backend.dtos.getQuestions;

import com.example.social_media_backend.model.CATEGORY;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class QuestionDTOget {


    private Long id;

    private String content;

    private CATEGORY category;

    private String githubLink;

    private List<AnswerDTO> answers = new ArrayList<>();

    private UserDTOquestionGet userDTOquestionGet;
}
