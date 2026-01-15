package com.example.social_media_backend.repository;

import com.example.social_media_backend.model.Answers;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AnswerRepository extends JpaRepository<Answers,Long> {
}
