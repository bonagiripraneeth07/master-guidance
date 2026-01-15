package com.example.social_media_backend.repository;

import com.example.social_media_backend.model.CATEGORY;
import com.example.social_media_backend.model.Posts;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Set;


public interface PostsRepository extends JpaRepository<Posts,Long> {
    @Query("SELECT p FROM Posts p WHERE p.category IN :categories")
    List<Posts> findAllByCategoryIn(Set<CATEGORY> categories);
}
