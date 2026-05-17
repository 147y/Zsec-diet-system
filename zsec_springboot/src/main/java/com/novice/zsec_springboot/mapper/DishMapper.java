package com.novice.zsec_springboot.mapper;


import com.novice.zsec_springboot.entity.Dish;
import com.novice.zsec_springboot.entity.Employee;
import org.apache.ibatis.annotations.Delete;
import org.apache.ibatis.annotations.Select;

import java.util.List;

public interface DishMapper {
    List<Dish> selectAll(Dish dish);

    @Select("select * from dish where id = #{id}")
    Dish selectById(Integer id);

    void insert(Dish dish);

    void updateById(Dish dish);

    @Delete("delete from dish where id = #{id}")
    void deleteById(Integer id);

    void updateStatus(Dish dish);
}
