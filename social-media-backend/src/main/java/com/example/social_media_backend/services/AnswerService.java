package com.example.social_media_backend.services;

import com.example.social_media_backend.model.Answers;
import com.example.social_media_backend.model.Posts;
import com.example.social_media_backend.model.UserInfo;
import com.example.social_media_backend.repository.AnswerRepository;
import com.example.social_media_backend.repository.PostsRepository;
import com.example.social_media_backend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;

@Service
@Slf4j
public class AnswerService {

    AnswerRepository answerRepository;
    UserRepository userRepository;
    PostsRepository postsRepository;
    AnswerService(AnswerRepository answerRepository,UserRepository userRepository,PostsRepository postsRepository){
        this.answerRepository = answerRepository;
        this.userRepository = userRepository;
        this.postsRepository = postsRepository;
    }

    @Transactional
    public boolean setAnswer(Long id, Answers answers,UserInfo userInfo){

        Posts posts = postsRepository.findById(id).get();


        Answers answers1 = new Answers();
        answers1.setContent(answers.getContent());
        answers1.setRating(answers.getRating());


        answers1.setPostedDate(LocalDate.now());
        answers1.setPostInfo(posts);
        answers1.setUserInfo(userInfo);

        posts.getAnswers().add(answers1);
        userInfo.getAnswersMade().add(answers1);

     //  postsRepository.save(posts);
    //    userRepository.save(userInfo);
       answerRepository.save(answers1);

        return true;
    }

    @Transactional
    public boolean deleteAnswer(Long id){
        Answers answers = answerRepository.findById(id).get();
        UserInfo userInfo = answers.getUserInfo();
        Posts posts = answers.getPostInfo();

        userInfo.getAnswersMade().remove(answers);
        posts.getAnswers().remove(answers);

        answerRepository.deleteById(id);
    //    userRepository.save(userInfo);
        postsRepository.save(posts);

        return true;
    }

    public void updateAnswer(Long id,String content){
        Answers answers = answerRepository.findById(id).get();
        answers.setContent(content);
        answerRepository.save(answers);
    }

    @Transactional
    public boolean rateAnswer(Long id,Integer rating){

        Answers answers = answerRepository.findById(id).get();
        answers.setRating(rating);
        answerRepository.save(answers);

        return true;
    }
}
