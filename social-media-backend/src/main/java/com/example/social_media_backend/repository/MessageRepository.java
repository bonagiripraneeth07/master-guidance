package com.example.social_media_backend.repository;

import com.example.social_media_backend.model.MessageTable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;


public interface MessageRepository extends JpaRepository<MessageTable,Long> {
        List<MessageTable> findByCategory(String category);

}
