package com.example.social_media_backend.dtos;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class Postdto {
    private Long id;
    private Long user_id;
    private Long path;
    private String caption;
}
