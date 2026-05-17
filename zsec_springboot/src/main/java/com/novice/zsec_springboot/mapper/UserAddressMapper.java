package com.novice.zsec_springboot.mapper;

import com.novice.zsec_springboot.entity.UserAddress;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Select;

import java.util.List;

@Mapper
public interface UserAddressMapper {
    List<UserAddress> selectAll(Integer userId);

    void insert(UserAddress userAddress);

    void updateById(UserAddress userAddress);

    @Delete("delete from user_address where id = #{id}")
    void deleteById(Integer id);

    void updateAllToNotDefault(Integer userId);

    void setDefault(Integer id);
}
