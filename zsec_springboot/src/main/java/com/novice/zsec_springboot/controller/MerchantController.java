package com.novice.zsec_springboot.controller;

import com.novice.zsec_springboot.common.JwtUtil;
import com.novice.zsec_springboot.common.R;
import com.novice.zsec_springboot.entity.Merchant;
import com.novice.zsec_springboot.service.MerchantService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/merchant")
public class MerchantController {

    @Resource
    private MerchantService merchantService;

    @Resource
    private JwtUtil jwtUtil;

    @PostMapping("/login")
    public R<Map<String, Object>> login(@RequestBody Merchant merchant) {
        Merchant loginMerchant = merchantService.login(merchant);
        String token = jwtUtil.generateToken(loginMerchant.getUsername(), "merchant");
        Map<String, Object> result = new HashMap<>();
        result.put("merchant", loginMerchant);
        result.put("token", token);
        return R.success(result);
    }
}
