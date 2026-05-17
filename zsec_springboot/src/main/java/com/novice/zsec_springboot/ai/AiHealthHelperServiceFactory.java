package com.novice.zsec_springboot.ai;

import dev.langchain4j.memory.ChatMemory;
import dev.langchain4j.memory.chat.MessageWindowChatMemory;
import dev.langchain4j.model.chat.ChatModel;
import dev.langchain4j.model.chat.StreamingChatModel;
import dev.langchain4j.service.AiServices;
import jakarta.annotation.Resource;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class AiHealthHelperServiceFactory {
    @Resource
    private ChatModel qwenChantModel;

    @Resource
    private StreamingChatModel qwenStreamingChatModel;

    @Bean
    public AiHealthHelperService aiHealthHelperService(){
        ChatMemory chatMemory = MessageWindowChatMemory.withMaxMessages(10);
        AiHealthHelperService aiHealthHelperService = AiServices.builder(AiHealthHelperService.class)
                .chatModel(qwenChantModel)
                .streamingChatModel(qwenStreamingChatModel)
                .chatMemory(chatMemory)
                .chatMemoryProvider(memoryId->MessageWindowChatMemory.withMaxMessages(10))
                .build();
        return aiHealthHelperService;
    }
}
