package com.example.social_media_backend.dtos.getQuestions;

import com.example.social_media_backend.model.Answers;
import com.example.social_media_backend.model.Posts;
import com.example.social_media_backend.model.UserInfo;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Component
@Slf4j
public class MapperQuestionGet {
    public List<QuestionDTOget> MapperPostsTOQuestionDTOget(UserInfo userInfo, List<Posts> postList){

        List<QuestionDTOget> questionDTOgetList = new ArrayList<>();
        for(Posts post : postList){
             QuestionDTOget questionDTOget = new QuestionDTOget();
             questionDTOget.setId(post.getId());
             questionDTOget.setContent(post.getContent());
             questionDTOget.setGithubLink(post.getGithubLink());
             questionDTOget.setCategory(post.getCategory());
             List<AnswerDTO> answerDTOList = new ArrayList<>();
             for(Answers answer : post.getAnswers()){
                 AnswerDTO answerDTO = new AnswerDTO();
                 answerDTO.setId(answer.getId());
                 answerDTO.setRating(answer.getRating());
                 answerDTO.setPostedDate(answer.getPostedDate());
                 answerDTO.setContent(answer.getContent());

                 log.info("ANSWER ID "+answerDTO.getId());
                 log.info("ANSWER CONTENT "+answerDTO.getContent());
                 log.info("ANSWER POSTING DATA "+answerDTO.getPostedDate());

                 UserDTOquestionGet userDTOquestionGet = new UserDTOquestionGet();
                 userDTOquestionGet.setId(answer.getUserInfo().getId());
                 userDTOquestionGet.setUsername(answer.getUserInfo().getUsername());
                 userDTOquestionGet.setCategories(answer.getUserInfo().getCategories());
                 userDTOquestionGet.setRating(answer.getUserInfo().getRating());
                 userDTOquestionGet.setEmail(answer.getUserInfo().getEmail());

                 log.info("USER ID "+userDTOquestionGet.getId());
                 log.info("USERNAME "+userDTOquestionGet.getUsername());
                 log.info("USER CATEGORIES "+userDTOquestionGet.getCategories());
                 log.info("USER RATING "+userDTOquestionGet.getRating());
                 log.info("USER EMAIL "+userDTOquestionGet.getEmail());

                 answerDTO.setUserInfo(userDTOquestionGet);
                 log.info("USER DETAILS "+userDTOquestionGet);
                 answerDTOList.add(answerDTO);
             }
             questionDTOget.setAnswers(answerDTOList);

             questionDTOgetList.add(questionDTOget);
        }

     return questionDTOgetList;
    }

    public List<AnswerDTO> mapAnswerToAnswerDTO(Set<Answers> answers){
        List<AnswerDTO> answerDTOList = new ArrayList<>();

        for(Answers answer : answers){
            AnswerDTO answerDTO = new AnswerDTO();

            answerDTO.setId(answer.getId());
            answerDTO.setContent(answer.getContent());
            answerDTO.setRating(answer.getRating());
            answerDTO.setPostedDate(answer.getPostedDate());

            answerDTOList.add(answerDTO);
        }
        return answerDTOList;
    }
}
