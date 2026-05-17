package com.novice.zsec_springboot.controller;

import com.novice.zsec_springboot.ai.AiHealthHelperService;
import com.novice.zsec_springboot.common.R;
import jakarta.annotation.Resource;
import org.springframework.http.codec.ServerSentEvent;
import org.springframework.web.bind.annotation.*;
import reactor.core.publisher.Flux;

@RestController
@RequestMapping("/ai")
public class AiController {
    @Resource
    private AiHealthHelperService aiHealthHelperService;

    @GetMapping("/chat")
    public Flux<ServerSentEvent<String>> chat(int memoryId,String message){
       return  aiHealthHelperService.chatStream(memoryId,message)
                .map(chunk->ServerSentEvent.<String>builder()
                        .data(chunk)
                        .build()
                );
    }

    @PostMapping("/chat/answer")//微信小程序
    public R<String> getAiAnswer(@RequestParam int memoryId, @RequestParam String message) {
        String aiAnswer = aiHealthHelperService.chat(memoryId, message);
        return R.success("思考完毕",aiAnswer);
    }
}
