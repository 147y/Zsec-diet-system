package com.novice.zsec_springboot.mapper;

import com.novice.zsec_springboot.entity.Merchant;
import org.apache.ibatis.annotations.Select;

public interface MerchantMapper {

    @Select("select * from merchant where username = #{username}")
    Merchant selectByUsername(String username);
}
