package com.novice.zsec_springboot.mapper;

import com.novice.zsec_springboot.entity.OrderDetail;

import java.util.List;

public interface OrderDetailMapper {
    List<OrderDetail> selectByOrderId(Integer orderId);

    void insert(OrderDetail orderDetail);

    void batchInsert(List<OrderDetail> orderDetails);
}