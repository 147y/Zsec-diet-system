package com.novice.zsec_springboot.controller;

import cn.hutool.core.io.FileUtil;
import com.novice.zsec_springboot.common.JwtUtil;
import com.novice.zsec_springboot.common.R;
import com.novice.zsec_springboot.entity.User;
import com.novice.zsec_springboot.exception.CustomException;
import com.novice.zsec_springboot.service.UserService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/user")
public class UserController {

    @Resource
    private UserService userService;

    @Resource
    private JwtUtil jwtUtil;

    private static final String filePath = System.getProperty("user.dir")+"/files/";

    @PostMapping("/login")
    public R<Map<String, Object>> login(@RequestBody User user) {
        User loginUser = userService.login(user);
        String token = jwtUtil.generateToken(loginUser.getUserAccount(), "user");
        Map<String, Object> result = new HashMap<>();
        result.put("user", loginUser);
        result.put("token", token);
        return R.success(result);
    }

    @PostMapping("/register")
    public R<String> register(@RequestBody User user) {
        userService.register(user);
        return R.success("注册成功");
    }

    @PostMapping("/update")
    public R<String> update(@RequestBody User user) {
        userService.update(user);
        return R.success("更新成功");
    }

    @GetMapping("/selectById/{id}")
    public R<User> selectById(@PathVariable Integer id) {
        User user = userService.selectById(id);
        return R.success(user);
    }

    @PostMapping("/uploadAvatar")
    public R<String> uploadAvatar(@RequestParam("file") MultipartFile file, @RequestParam("userId") Integer userId) {
        String originalFilename = file.getOriginalFilename();
        if(!FileUtil.isDirectory(filePath)){
            FileUtil.mkdir(filePath);
        }
        String fileName = System.currentTimeMillis() + "_" + originalFilename;
        String realPath = filePath + fileName;
        try {
            FileUtil.writeBytes(file.getBytes(), realPath);
        } catch (IOException e) {
            e.printStackTrace();
            throw new CustomException(1001, "上传失败");
        }
        String url = "http://localhost:9090/files/download/"+fileName;
        
        User user = new User();
        user.setId(userId);
        user.setUserImg(url);
        userService.update(user);
        
        return R.success("头像上传成功", url);
    }
}
