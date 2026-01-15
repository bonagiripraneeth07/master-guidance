package com.example.social_media_backend.services;

import com.example.social_media_backend.dtos.getQuestions.AnswerDTO;
import com.example.social_media_backend.dtos.getQuestions.QuestionDTOget;
import com.example.social_media_backend.dtos.getQuestions.UserDTOquestionGet;
import com.example.social_media_backend.dtos.sendQuestions.QuestionDTO;

import com.example.social_media_backend.model.Answers;
import com.example.social_media_backend.model.CATEGORY;
import com.example.social_media_backend.model.Posts;
import com.example.social_media_backend.model.UserInfo;
import com.example.social_media_backend.repository.AnswerRepository;
import com.example.social_media_backend.repository.PostsRepository;
import com.example.social_media_backend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@Service
@Slf4j
public class QuestionService {

    PostsRepository postsRepository;
    UserRepository userRepository;
    AnswerRepository answerRepository;



    QuestionService(PostsRepository postsRepository,UserRepository userRepository,AnswerRepository answerRepository){
        this.postsRepository = postsRepository;
        this.userRepository = userRepository;
        this.answerRepository = answerRepository;

    }

    public QuestionDTOget getOneQuestion(Long id){
        Posts posts = postsRepository.findById(id).get();
        QuestionDTOget questionDTOget = new QuestionDTOget();
        questionDTOget.setId(posts.getId());
        questionDTOget.setCategory(posts.getCategory());
        questionDTOget.setContent(posts.getContent());
        questionDTOget.setGithubLink(posts.getGithubLink());

        List<Answers> answersList = posts.getAnswers();
        List<AnswerDTO> answerDTOList = new ArrayList<>();
        for(Answers answers : answersList){
            AnswerDTO answerDTO = new AnswerDTO();
            answerDTO.setId(answers.getId());
            answerDTO.setContent(answers.getContent());
            answerDTO.setRating(answers.getRating());
            answerDTO.setPostedDate(answers.getPostedDate());

            UserDTOquestionGet userDTOquestionGet = new UserDTOquestionGet();
            userDTOquestionGet.setId(answers.getUserInfo().getId());
            userDTOquestionGet.setUsername(answers.getUserInfo().getUsername());
            userDTOquestionGet.setEmail(answers.getUserInfo().getEmail());
            userDTOquestionGet.setCategories(answers.getUserInfo().getCategories());
            userDTOquestionGet.setRating(answers.getUserInfo().getRating());

            answerDTO.setUserInfo(userDTOquestionGet);

            answerDTOList.add(answerDTO);
        }
        questionDTOget.setAnswers(answerDTOList);

        return questionDTOget;
    }


    @Transactional
    public boolean setQuestion(UserInfo userInfo, QuestionDTO posts){
              log.info("ENTERED SET QUESTION METHOD");
              log.info("QUESTION IS "+posts.getContent());
              log.info("USER NAME IS "+userInfo.getUsername());
            Posts posts1 = new Posts();

            posts1.setUserInfo(userInfo);
            posts1.setGithubLink(posts.getGithubLink());
            posts1.setContent(posts.getContent());
            log.info("BEFORE MAKING ENUM "+posts.getCategory());
            CATEGORY category = CATEGORY.valueOf(posts.getCategory());
            log.info("AFTER MAKING ENUM "+category);
        System.out.println(category instanceof CATEGORY);
            posts1.setCategory(category);
             log.info("SET QUESTION");
         //   userInfo.getQuestionsList().add(posts1);

          //  userRepository.save(userInfo);
        Posts posts2 =    postsRepository.save(posts1);
           log.info("SAVED QUESTION");



            return true;

    }

    @Transactional
    public boolean deleteQuestion(Long id){
        System.out.println("deleted "+id);
        Posts posts = postsRepository.findById(id).get();
        System.out.println(posts.getContent());

      /*  posts.getAnswers().forEach(answer -> answer.setPostInfo(null));
        log.info("REMOVED POST INFO FROM ALL ANSWERS ASSOCIATED WITH POST");
        answerRepository.deleteAll(posts.getAnswers());
        log.info("DELETED ALL ANSWERS SUNNY");*/
         UserInfo userInfo = posts.getUserInfo();
         userInfo.getQuestionsList().remove(posts);
         userRepository.save(userInfo);
       /* UserInfo userInfo = posts.getUserInfo();
        userInfo.getQuestionsList().remove(posts);
        log.info("REMOVED POSTS FROM USER INFO");
        userRepository.save(userInfo);
        log.info("SAVED USER INFO");*/
 //       posts.getAnswers().removeAll(posts.getAnswers());

        // ------------   SQL QUERY
        /*
        * ALTER TABLE answers DROP CONSTRAINT fkkauv4227pra49oqimpje394i5;
          ALTER TABLE answers ADD CONSTRAINT fkkauv4227pra49oqimpje394i5
          FOREIGN KEY (post_id) REFERENCES posts (id) ON DELETE CASCADE;                             */
        posts.getAnswers().clear();
        postsRepository.delete(posts);

      //  answerRepository.deleteAll(posts.getAnswers());


        log.info("DELETED POST FROM POST REPOSITORY");

        return true;
    }
}
