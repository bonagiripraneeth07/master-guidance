package com.example.social_media_backend.model;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.Date;

@Entity
@Data
@NoArgsConstructor
@EqualsAndHashCode(exclude = {"postInfo", "userInfo"})
@AllArgsConstructor
public class Answers {

     @Id
     @GeneratedValue(strategy = GenerationType.IDENTITY)
     private Long id;

     private String content;

     private LocalDate postedDate;

     private Integer rating = 0;

     @ManyToOne()
     @JoinColumn(name = "userId")
     private UserInfo userInfo;

     @ManyToOne
     @JoinColumn(name = "postId",nullable = true)
     private Posts postInfo;
}
