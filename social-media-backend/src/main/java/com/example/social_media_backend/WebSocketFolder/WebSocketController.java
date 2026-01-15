package com.example.social_media_backend.WebSocketFolder;

import com.example.social_media_backend.model.MessageTable;
import com.example.social_media_backend.repository.MessageRepository;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.stereotype.Controller;

@Controller
public class WebSocketController {

    MessageRepository messageRepository;

    WebSocketController(MessageRepository messageRepository){
        this.messageRepository = messageRepository;
    }

    @MessageMapping("/message")
    @SendTo("/chat/BACKEND")
    public MessageDTO getMessage(MessageDTO messageDTO){
        System.out.println(messageDTO.getMessage());
        MessageTable messageTable = new MessageTable();

        messageTable.setSender(messageDTO.getSender());
        messageTable.setMessage(messageDTO.getMessage());
        messageTable.setCategory(messageDTO.getCategory());
        messageTable.setDate(messageDTO.getDate());

        messageRepository.save(messageTable);
        return messageDTO;
    }

}
