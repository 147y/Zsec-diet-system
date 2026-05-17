package com.novice.zsec_springboot.service;

import com.novice.zsec_springboot.entity.UserAddress;
import com.novice.zsec_springboot.mapper.UserAddressMapper;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;

@Service
public class UserAddressService {

    @Resource
    private UserAddressMapper userAddressMapper;

    public List<UserAddress> selectAll(Integer userId) {
        return userAddressMapper.selectAll(userId);
    }

    @Transactional
    public void add(UserAddress userAddress) {
        userAddress.setCreateTime(new Date());
        if (userAddress.getIsDefault() == null) {
            userAddress.setIsDefault(0);
        }
        if (userAddress.getIsDefault() == 1) {
            userAddressMapper.updateAllToNotDefault(userAddress.getUserId());
        }
        userAddressMapper.insert(userAddress);
    }

    @Transactional
    public void update(UserAddress userAddress) {
        if (userAddress.getIsDefault() != null && userAddress.getIsDefault() == 1) {
            userAddressMapper.updateAllToNotDefault(userAddress.getUserId());
        }
        userAddressMapper.updateById(userAddress);
    }

    public void deleteById(Integer id) {
        userAddressMapper.deleteById(id);
    }

    @Transactional
    public void setDefault(Integer id, Integer userId) {
        userAddressMapper.updateAllToNotDefault(userId);
        userAddressMapper.setDefault(id);
    }
}
