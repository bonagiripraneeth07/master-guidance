package com.example.social_media_backend.Controllers;

import com.example.social_media_backend.dtos.getQuestions.AnswerDTO;
import com.example.social_media_backend.dtos.getQuestions.MapperQuestionGet;
import com.example.social_media_backend.dtos.getQuestions.QuestionDTOget;
import com.example.social_media_backend.dtos.searchDTO.UserDTO;

import com.example.social_media_backend.dtos.sendQuestions.QuestionDTO;
import com.example.social_media_backend.dtos.toGetUser.DTOofQuestion;
import com.example.social_media_backend.dtos.toGetUser.DTOofUser;
import com.example.social_media_backend.model.*;
import com.example.social_media_backend.repository.PostsRepository;
import com.example.social_media_backend.services.AnswerService;
import com.example.social_media_backend.services.QuestionService;
import com.example.social_media_backend.services.UserService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.*;

@RestController
@RequestMapping("/api/user")
@Slf4j
public class RESTAPIController {

    UserService userService;
    QuestionService questionService;

    MapperQuestionGet mapperQuestionGet;

    PostsRepository postsRepository;

    AnswerService answerService;
    RESTAPIController(UserService userService,QuestionService questionService,AnswerService answerService,MapperQuestionGet mapperQuestionGet,PostsRepository postsRepository){
        this.userService = userService;
        this.answerService = answerService;
        this.questionService = questionService;
        this.mapperQuestionGet = mapperQuestionGet;
        this.postsRepository = postsRepository;
    }

    @GetMapping("/search")
    public ResponseEntity searchUser(@RequestParam("query") String query,@RequestParam("page") Integer page,@RequestParam("count") Integer count){
        try{
            Pageable pageable = PageRequest.of(page,count);
            Page<UserInfo> userInfoPage = userService.searchUsers(query,pageable);
            List<UserInfo> searchResult = userInfoPage.stream().toList();

            List<UserDTO> userDTOS = new ArrayList<>();

            for(UserInfo user : searchResult){
                UserDTO userDTO = new UserDTO();
                userDTO.setId(user.getId());
                userDTO.setName(user.getUsername());
                userDTO.setEmail(user.getEmail());
                userDTO.setCategories(user.getCategories());

                userDTOS.add(userDTO);
            }

            return ResponseEntity.ok(Collections.singletonMap("result",userDTOS));
        }catch (Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

    }
    // remove id
    @GetMapping("/get/user/rating")
    public ResponseEntity getUserRating(){
        Object authUserObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(authUserObject instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        UserInfo userInfo = (UserInfo) authUserObject;
        try{
            if(userInfo.getAnswersMade().size()==0){
                return ResponseEntity.ok(Collections.singletonMap("message","0"));
            }
            Integer rating = userService.getUserRating(userInfo.getId());

            return ResponseEntity.ok(Collections.singletonMap("message",rating));
        }catch(Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

    }

    @GetMapping("/get")
    public ResponseEntity getOneUser(){
        log.info("ENTERED USER GET");
        Object userAuthenticationObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        UserInfo userInfo = (UserInfo) userAuthenticationObject;
        log.info("GOT SINGLE USER INFO "+userInfo.getUsername());
        DTOofUser dtOofUser = new DTOofUser();
        dtOofUser.setId(userInfo.getId());
        dtOofUser.setName(userInfo.getUsername());
        dtOofUser.setEmail(userInfo.getEmail());
        dtOofUser.setCategories(userInfo.getCategories());
        if(userInfo.getUserInfoDetails()!= null ){
            dtOofUser.setBio(userInfo.getUserInfoDetails());
        }
        if(userInfo.getUserStudies()!= null){
            dtOofUser.setQualification(userInfo.getUserStudies());
        }

        List<DTOofQuestion> dtOofQuestions = new ArrayList<DTOofQuestion>();
        List<Posts> posts = userInfo.getQuestionsList();

        for(Posts posts1 : posts){
            DTOofQuestion dtOofQuestion = new DTOofQuestion();
            dtOofQuestion.setId(posts1.getId());
            dtOofQuestion.setContent(posts1.getContent());
            dtOofQuestion.setGithubLink(posts1.getGithubLink());

            dtOofQuestions.add(dtOofQuestion);
        }

        dtOofUser.setQuestions(dtOofQuestions);

        return ResponseEntity.ok(Collections.singletonMap("message",dtOofUser));

    }


    // ------------------------- REMOVE ID FROM PATH VARIABLE

    @PostMapping("/set/categories")
    public ResponseEntity setCategories(@RequestBody List<String> categories){

        Object userAuthObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(userAuthObject instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        else{

            UserInfo userInfo = (UserInfo) userAuthObject;
            boolean isCompleted = userService.addCategories(categories,userInfo);
            if(isCompleted){
                return ResponseEntity.status(HttpStatus.OK).build();
            }else{
                return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
            }

    }
    }

    @PatchMapping("/add/categories")
    public ResponseEntity updateCategories(@RequestBody List<String> categories){
        try{
            Object UserAuthenticationObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            if(UserAuthenticationObject instanceof  String){
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }
            UserInfo userInfo = (UserInfo) UserAuthenticationObject;
            boolean isCompleted = userService.updateCategories(categories,userInfo);
            return ResponseEntity.status(HttpStatus.OK).build();
        }catch(Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @PatchMapping("/delete/categories/{id}")
    public ResponseEntity deleteCategories(@RequestBody List<String> categories,@PathVariable Long id){
        try{
            boolean isCompleted = userService.deleteCategories(categories,id);
            return ResponseEntity.status(HttpStatus.OK).build();
        }catch(Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    // ----------------- REMOVE ID FROM PATH VARIABLE


    // -------------- remove id
    @PostMapping("/set/question")
    public ResponseEntity setQuestion(@RequestBody QuestionDTO posts){

        Object userAuthenticationObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();

        if(userAuthenticationObject instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        UserInfo userInfo = (UserInfo) userAuthenticationObject;
        boolean isCompleted = questionService.setQuestion(userInfo,posts);

        if(isCompleted){
            return ResponseEntity.status(HttpStatus.OK).build();
        }else{
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @DeleteMapping("/delete/question/{id}")
    public ResponseEntity deleteQuestion(@PathVariable Long id){
        questionService.deleteQuestion(id);
        return ResponseEntity.status(HttpStatus.OK).build();
    }

    @GetMapping("/get/user/question")
    public ResponseEntity getQuestionsOfOneUser(){
        Object userAuthObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(userAuthObject instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
       UserInfo userInfo = (UserInfo) userAuthObject;
       List<Posts> allPosts = userInfo.getQuestionsList();

       List<QuestionDTOget> questionDTOgetList = mapperQuestionGet.MapperPostsTOQuestionDTOget(userInfo,allPosts);

       return ResponseEntity.ok(Collections.singletonMap("message",questionDTOgetList));

    }

    @GetMapping("/get/question/category")
    public ResponseEntity getQuestionBasedOnCategory(){
        Object userAuthObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(userAuthObject instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        UserInfo userInfo = (UserInfo) userAuthObject;

        Set<CATEGORY> categories = userInfo.getCategories();

        List<Posts> allPosts = postsRepository.findAllByCategoryIn(categories);

        List<QuestionDTOget> questionDTOgetList = mapperQuestionGet.MapperPostsTOQuestionDTOget(userInfo,allPosts);

        return ResponseEntity.ok(Collections.singletonMap("message",questionDTOgetList));
    }

    @GetMapping("/get/question/{id}")
    public ResponseEntity getQuestions(@PathVariable Long id){
        try{
            QuestionDTOget questionDTOget = questionService.getOneQuestion(id);

            return ResponseEntity.ok(Collections.singletonMap("message",questionDTOget));
        }catch (Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

    }

    // ------------ ANSWER END POINTS

    // ------- this is id of post
    // -------- user id is id of the user who gave answer and
    @PostMapping("/set/answer/{id}")
    public ResponseEntity setAnswer(@PathVariable Long id, @RequestBody Answers answers){
        Object AuthenticationObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(AuthenticationObject instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        UserInfo userInfo = (UserInfo) AuthenticationObject;
        boolean isCompleted = answerService.setAnswer(id,answers,userInfo);

        if(isCompleted){
            return ResponseEntity.status(HttpStatus.OK).build();
        }else{
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @GetMapping("/get/answers")
    public ResponseEntity getAllAnswers(){
        Object UserAuthenticationObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(UserAuthenticationObject instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
        UserInfo userInfo = (UserInfo) UserAuthenticationObject;
        List<AnswerDTO> answerDTOList = mapperQuestionGet.mapAnswerToAnswerDTO(userInfo.getAnswersMade());
        return ResponseEntity.ok(Collections.singletonMap("message",answerDTOList));
    }

    @DeleteMapping("/delete/answer/{id}")
    public ResponseEntity deleteAnswer(@PathVariable Long id){
        boolean isCompleted = answerService.deleteAnswer(id);
        if(isCompleted){
            return ResponseEntity.status(HttpStatus.OK).build();
        }else{
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }

    @PatchMapping("/update/answer/{id}")
    public ResponseEntity updateAnswer(@PathVariable Long id,@RequestParam("content") String content){
        try{
            answerService.updateAnswer(id,content);

            return ResponseEntity.status(HttpStatus.OK).build();
        }catch(Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @PatchMapping("/rate/answer")
    public ResponseEntity rateAnswer(@RequestParam("id") Long id ,@RequestParam("rating") Integer rating){
        boolean isCompleted = answerService.rateAnswer(id,rating);
        if(isCompleted){
            return ResponseEntity.status(HttpStatus.OK).build();
        }else{
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).build();
        }
    }


    /* user qualification set */

    @PostMapping("/set/qualification/{content}")
    public ResponseEntity setUserQualification(@PathVariable String content){
        try{
            Object authenticationObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            if(authenticationObject instanceof String){
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }
            UserInfo userInfo = (UserInfo) authenticationObject;

            userService.setUserQualification(userInfo,content);

            return ResponseEntity.status(HttpStatus.OK).build();
        }catch (Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }

    }

    /* User bio set */

    @PostMapping("/set/bio/{content}")
    public ResponseEntity setUserBio(@PathVariable String content) {
        try{

            Object authenticationObject = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
            if(authenticationObject instanceof String){
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }
            UserInfo userInfo = (UserInfo) authenticationObject;

            userService.setUserBio(userInfo,content);

            return ResponseEntity.status(HttpStatus.OK).build();

        }catch(Exception e){
            System.out.println(e);
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }

    }

    @GetMapping("/messages/get/{category}")
    public ResponseEntity getMessages(@PathVariable String category){
        System.out.println("GOT IT SUNNY");

        List<Map<String, Object>> messages   = userService.getMessages(category);

        return ResponseEntity.ok(Collections.singletonMap("message",messages));
    }

}
