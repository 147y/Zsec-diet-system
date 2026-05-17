package com.novice.zsec_springboot.mapper;

import com.novice.zsec_springboot.entity.OrderMain;
import org.apache.ibatis.annotations.Select;

import java.util.List;

public interface OrderMainMapper {
    List<OrderMain> selectAll(OrderMain orderMain);

    @Select("select * from order_main where id = #{id}")
    OrderMain selectById(Integer id);

    void insert(OrderMain orderMain);

    void updateById(OrderMain orderMain);

    void updateStatus(OrderMain orderMain);

    List<OrderMain> selectByStatus(List<String> statusList);
}