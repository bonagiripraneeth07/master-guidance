package com.example.social_media_backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.ToString;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Entity
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Posts {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne()
    @JoinColumn(name = "userId")
    @ToString.Exclude
    private UserInfo userInfo;

    private String content;

    @Enumerated(EnumType.STRING)
    private CATEGORY category;

    private String githubLink;


    @OneToMany(mappedBy = "postInfo",cascade = CascadeType.ALL,orphanRemoval = true,fetch = FetchType.EAGER)
    @ToString.Exclude
    private List<Answers> answers = new ArrayList<>();
}
