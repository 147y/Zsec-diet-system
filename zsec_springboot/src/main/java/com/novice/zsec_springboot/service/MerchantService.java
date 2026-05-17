package com.novice.zsec_springboot.service;

import com.novice.zsec_springboot.entity.Merchant;
import com.novice.zsec_springboot.exception.CustomException;
import com.novice.zsec_springboot.mapper.MerchantMapper;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

@Service
public class MerchantService {
    @Resource
    private MerchantMapper merchantMapper;

    public Merchant login(Merchant merchant) {
        String username = merchant.getUsername();
        Merchant dbMerchant = merchantMapper.selectByUsername(username);
        if (dbMerchant == null){
            throw new CustomException(1001, "用户不存在");
        }
        String password = merchant.getPassword();
        if(!dbMerchant.getPassword().equals( password)){
            throw new CustomException(1002, "密码错误");
        }
        return dbMerchant;
    }
}
