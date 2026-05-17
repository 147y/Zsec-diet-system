package com.novice.zsec_springboot.ai;

import dev.langchain4j.data.message.AiMessage;
import dev.langchain4j.data.message.SystemMessage;
import dev.langchain4j.data.message.UserMessage;
import dev.langchain4j.model.chat.ChatModel;
import dev.langchain4j.model.chat.response.ChatResponse;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Service
@Slf4j
public class AiHealthHelper {
    @Resource
    private ChatModel qwenChatModel;

    private static final String SYSTEMP_MESSAGE = """
            你是健康领域的小助手，帮助用户回答饮食健康相关的问题，并给出建议，重点关注 4 个方向：
            1.根据用户目标规划用户的健康饮食路线
            2.提供饮食搭配的建议
            3.分享一些健康饮食或者运动健康的小常识
            4.生成用户的营养健康周报
            """;

    public String chat(String message) {
        SystemMessage systemMessage = SystemMessage.from(SYSTEMP_MESSAGE);
        UserMessage userMessage = UserMessage.from(message);
        ChatResponse chatResponse = qwenChatModel.chat(systemMessage,userMessage);
        AiMessage aiMessage = chatResponse.aiMessage();
        log.info("AI输出: {}", aiMessage.toString());
        return aiMessage.text();
    }
}
