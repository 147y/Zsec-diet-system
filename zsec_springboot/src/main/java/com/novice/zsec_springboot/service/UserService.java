package com.novice.zsec_springboot.service;

import com.novice.zsec_springboot.entity.User;
import com.novice.zsec_springboot.exception.CustomException;
import com.novice.zsec_springboot.mapper.UserMapper;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;
import org.springframework.util.DigestUtils;

@Service
public class UserService {
    @Resource
    private UserMapper userMapper;

    public User login(User user) {
        String userAccount = user.getUserAccount();
        User dbUser = userMapper.selectByUserAccount(userAccount);
        if (dbUser == null) {
            throw new CustomException(1001, "用户不存在");
        }
        String userPassword = user.getUserPassword();
        String md5Password = DigestUtils.md5DigestAsHex(userPassword.getBytes());
        if (!dbUser.getUserPassword().equals(md5Password)) {
            throw new CustomException(1002, "密码错误");
        }
        return dbUser;
    }

    public void register(User user) {
        String userAccount = user.getUserAccount();
        User existingUser = userMapper.selectByUserAccount(userAccount);
        if (existingUser != null) {
            throw new CustomException(1003, "账号已存在");
        }
        String userPassword = user.getUserPassword();
        String md5Password = DigestUtils.md5DigestAsHex(userPassword.getBytes());
        user.setUserPassword(md5Password);
        userMapper.insert(user);
    }

    public void update(User user) {
        userMapper.update(user);
    }

    public User selectById(Integer id) {
        return userMapper.selectById(id);
    }
}
