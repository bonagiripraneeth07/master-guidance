package com.example.social_media_backend.dtos.getQuestions;

import com.example.social_media_backend.model.Posts;
import com.example.social_media_backend.model.UserInfo;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class AnswerDTO {
    private Long id;

    private String content;

    private LocalDate postedDate;

    private Integer rating = 0;

    private UserDTOquestionGet userInfo;

}
