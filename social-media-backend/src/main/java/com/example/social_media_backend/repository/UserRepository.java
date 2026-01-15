package com.example.social_media_backend.repository;


import com.example.social_media_backend.model.UserInfo;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


public interface UserRepository extends JpaRepository<UserInfo,Long> {
          UserInfo findByEmail(String email);
          UserInfo findByUsername(String username);

           Page<UserInfo> findByUsernameContainingIgnoreCase(String name, Pageable pageable);
}
