package com.example.social_media_backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.*;

import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@EqualsAndHashCode(exclude = {"questionsList", "answersMade", "subscribedUsers"})
@Data
@Builder
public class UserInfo {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String username;

    private String userStudies;

    private String userInfoDetails;

    @Column(nullable = false)
    private String password;

    @Column(nullable = false)
    private String email;

    @Enumerated(EnumType.STRING)
    private Set<CATEGORY> categories;


    private Integer Rating = 0;

    @OneToMany(mappedBy = "userInfo",cascade = CascadeType.ALL,orphanRemoval = true,fetch = FetchType.EAGER)
    @ToString.Exclude
    private List<Posts> questionsList = new ArrayList<>();


    @OneToMany(mappedBy = "userInfo",cascade = CascadeType.ALL,orphanRemoval = true,fetch = FetchType.EAGER)
    @ToString.Exclude
    private Set<Answers> answersMade = new HashSet<>();

}
