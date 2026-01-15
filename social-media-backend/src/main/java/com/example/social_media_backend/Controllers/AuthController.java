package com.example.social_media_backend.Controllers;

import com.example.social_media_backend.dtos.DTOMapping;
import com.example.social_media_backend.dtos.UserDTO;
import com.example.social_media_backend.dtos.UserSignUPDTO;
import com.example.social_media_backend.dtos.toGetUser.DTOofQuestion;
import com.example.social_media_backend.dtos.toGetUser.DTOofUser;
import com.example.social_media_backend.model.Posts;
import com.example.social_media_backend.model.UserInfo;
import com.example.social_media_backend.repository.UserRepository;
import com.example.social_media_backend.securityConfigurations.JWTConfiguration;
import com.example.social_media_backend.services.UserAuthService;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@RestController
@RequestMapping("/api/auth")
@Slf4j
public class AuthController {
    UserAuthService userAuthService;
    UserRepository userRepository;
    JWTConfiguration jwtConfiguration;

    AuthController(UserAuthService userAuthService,JWTConfiguration jwtConfiguration,UserRepository userRepository){
        this.userAuthService = userAuthService;
        this.userRepository = userRepository;
        this.jwtConfiguration = jwtConfiguration;
    }

    @GetMapping("/check")
    public ResponseEntity checkAuthentication()
    {
        try{
            System.out.println("CAME TO CHECK");
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            Object principal = authentication.getPrincipal();
            System.out.println(principal);
            if(principal instanceof String){
                //   UserInfo userInfo = (UserInfo) principal;

                log.info("USER NOT AUTHENTICATED");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }
            log.info("USER AUTHENTICATED");
            return ResponseEntity.ok(Collections.singletonMap("message","auth"));
        }catch (Exception e){
            System.out.println(e);
            System.out.println(e.getMessage());
        }

        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
    }

    @PostMapping("/login")
    public ResponseEntity loginUser(@RequestBody UserSignUPDTO userSignUPDTO,HttpServletResponse response){
        Boolean isAuthorized = userAuthService.loginUser(userSignUPDTO);
        if(isAuthorized){

            UserInfo userInfo = userRepository.findByEmail(userSignUPDTO.getEmail());

            UserDTO userDTO = new UserDTO();

            userDTO.setId(userInfo.getId());
            userDTO.setUsername(userInfo.getUsername());
            userDTO.setEmail(userInfo.getEmail());

            userDTO.setPassword(userInfo.getPassword());

            Cookie cookie = new Cookie("jwt",jwtConfiguration.createJWTToken(userDTO));

            cookie.setHttpOnly(true);
            cookie.setMaxAge(24*60*60);
            cookie.setPath("/");
            cookie.setSecure(false);

            response.addCookie(cookie);

            return ResponseEntity.status(HttpStatus.OK).build();
        }else{
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }
    }

    @PostMapping("/signup")
    public ResponseEntity signupUser(@RequestBody UserSignUPDTO userSignUPDTO, HttpServletResponse response){

            userAuthService.registerUser(userSignUPDTO);
             UserInfo userInfo = userRepository.findByEmail(userSignUPDTO.getEmail());
            UserDTO userDTO = new DTOMapping().mapUserInfotoUserDTO(userInfo);

            String token = jwtConfiguration.createJWTToken(userDTO);

        Cookie cookie = new Cookie("jwt",token);
        cookie.setHttpOnly(true);
        cookie.setMaxAge(24*60*60);
        cookie.setPath("/");
        cookie.setSecure(false);

        response.addCookie(cookie);

            return ResponseEntity.ok(Collections.singletonMap("message","user saved"));
        }


 //   @PreAuthorize("hasAnyRole('USER', 'PREMIUM')")  // Accessible to USER or PREMIUM roles
  //  @PreAuthorize("hasRole('USER')")  // Only accessible to ADMIN
    @GetMapping("/dp")
    public ResponseEntity postProfilePicture() throws Exception{
        System.out.println("REQUEST CAME FOR DP");
        Thread.sleep(1000);
      return ResponseEntity.ok(Collections.singletonMap("message","hello sunny go"));
    }

    @GetMapping("/info")
    public ResponseEntity getauthUserinfo() throws Exception{
        System.out.println("REQUEST CAME FOR AUTH USER INFO");
        Thread.sleep(1000);

        Object principal = SecurityContextHolder.getContext().getAuthentication().getPrincipal();
        if(principal instanceof String){
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        UserInfo userInfo = (UserInfo) principal;
        System.out.println(userInfo.getUsername());

        DTOofUser dtOofUser = new DTOofUser();
        dtOofUser.setId(userInfo.getId());
        dtOofUser.setName(userInfo.getUsername());
        dtOofUser.setEmail(userInfo.getEmail());
        dtOofUser.setCategories(userInfo.getCategories());
        dtOofUser.setQualification(userInfo.getUserStudies());
        dtOofUser.setBio(userInfo.getUserInfoDetails());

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

}
