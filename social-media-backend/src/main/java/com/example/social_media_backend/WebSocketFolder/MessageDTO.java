package com.example.social_media_backend.WebSocketFolder;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MessageDTO {
    private String sender;
    private String message;
    private String time;
    private String category;
    private String date;
}
