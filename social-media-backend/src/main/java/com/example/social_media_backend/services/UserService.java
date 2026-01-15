package com.example.social_media_backend.services;

import com.example.social_media_backend.WebSocketFolder.MessageDTO;
import com.example.social_media_backend.model.*;
import com.example.social_media_backend.repository.MessageRepository;
import com.example.social_media_backend.repository.PostsRepository;
import com.example.social_media_backend.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.apache.catalina.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.stream.Collectors;

@Service
@Slf4j
public class UserService {
    UserRepository userRepository;
    PostsRepository postsRepository;

    MessageRepository messageRepository;

    UserService(UserRepository userRepository,PostsRepository postsRepository,MessageRepository messageRepository){
        this.userRepository = userRepository;
        this.postsRepository = postsRepository;
        this.messageRepository = messageRepository;
    }

   public Page<UserInfo> searchUsers(String query, Pageable pageable){
        return userRepository.findByUsernameContainingIgnoreCase(query,pageable);
   }

   public Integer getUserRating(Long id){
        UserInfo userInfo = userRepository.findById(id).get();
       Set<Answers> answers = userInfo.getAnswersMade();
       Integer totalQuestions = answers.size();
       log.info("TOTAL ANSWERS "+totalQuestions);
       Integer sumOfRating = 0;

       for(Answers answer : answers){
           sumOfRating = sumOfRating + answer.getRating();
       }
       log.info("SUM OF RATING "+sumOfRating);
       Integer ratingOfUser = sumOfRating/totalQuestions;
       log.info("RATING OF USER "+ratingOfUser);
       System.out.println("rating of user "+userInfo.getUsername()+" is "+ratingOfUser);

       return ratingOfUser;
   }


   @Transactional
   public boolean updateCategories(List<String>categories, UserInfo userInfo){
        Set<CATEGORY> categorieSet = categories.stream().map(c->CATEGORY.valueOf(c)).collect(Collectors.toSet());

        userInfo.getCategories().clear();
        userInfo.setCategories(categorieSet);
        userRepository.save(userInfo);
        return true;
   }

   @Transactional
   public boolean addCategories(List<String> categories,UserInfo userInfo){

        try{
            Set<CATEGORY> userCategories = categories.stream().map(c->CATEGORY.valueOf(c)).collect(Collectors.toSet());

            Set<CATEGORY> existingUserCategories = userInfo.getCategories();

            if(existingUserCategories == null){
                userInfo.setCategories(userCategories);
                userRepository.save(userInfo);
            }else{
                for(CATEGORY c : userCategories){
                    existingUserCategories.add(c);
                }

                userInfo.setCategories(existingUserCategories);
                userRepository.save(userInfo);
            }

            return true;
        }catch(Exception e){
            log.info(e.getMessage());
            return false;
        }

   }

    @Transactional
    public boolean deleteCategories(List<String> categories,Long id){


            Set<CATEGORY> categoriesToBeDeleted = categories.stream().map(c->CATEGORY.valueOf(c)).collect(Collectors.toSet());

            UserInfo userInfo = userRepository.findById(id).get();

            userInfo.getCategories().removeAll(categoriesToBeDeleted);

            userRepository.save(userInfo);

            return true;


    }


   public UserInfo getOneUser(Long id){
        Optional<UserInfo> user = userRepository.findById(id);
        if(user.isPresent()){

            return user.get();

        }else{
            return null;
        }
   }

    public void setUserQualification(UserInfo userInfo,String content){
        userInfo.setUserStudies(content);
        userRepository.save(userInfo);
    }

    public void setUserBio(UserInfo userInfo,String content){
        userInfo.setUserInfoDetails(content);
        userRepository.save(userInfo);
    }


    // --------    MESSAGE SERVICES


    public List<Map<String, Object>> getMessages(String category){

     List<MessageTable> messageTables= messageRepository.findByCategory(category);



        // Group messages by date
        Map<String, List<MessageTable>> groupedMessages = messageTables.stream()
                .collect(Collectors.groupingBy(MessageTable::getDate));

        // Prepare final result
        List<Map<String, Object>> result = new ArrayList<>();

        for (Map.Entry<String, List<MessageTable>> entry : groupedMessages.entrySet()) {
            Map<String, Object> dateGroup = new HashMap<>();
            dateGroup.put("date", entry.getKey());

            // Sort messages by time
            List<Map<String, String>> sortedMessages = entry.getValue().stream()
                    .map(message -> {
                        Map<String, String> messageMap = new HashMap<>();
                        messageMap.put("message", message.getMessage());
                        messageMap.put("sender", message.getSender());

                        return messageMap;
                    })
                    .collect(Collectors.toList());

            dateGroup.put("messages", sortedMessages);
            result.add(dateGroup);
        }
        result.forEach(System.out::println);
     return result;
    }


    // Method to parse date in dd-MM-yyyy format
    private static LocalDate parseDate(String date) {
        DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("d-MM-yyyy");
        return LocalDate.parse(date, dateFormatter);
    }



}
