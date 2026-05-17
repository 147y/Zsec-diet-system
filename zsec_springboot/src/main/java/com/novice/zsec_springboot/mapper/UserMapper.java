package com.novice.zsec_springboot.mapper;

import com.novice.zsec_springboot.entity.User;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

@Mapper
public interface UserMapper {
    User selectByUserAccount(String userAccount);
    
    @Select("select * from user where id = #{id}")
    User selectById(Integer id);
    
    void insert(User user);
    void update(User user);
}
