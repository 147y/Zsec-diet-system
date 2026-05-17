package com.novice.zsec_springboot.service;

import com.novice.zsec_springboot.entity.OrderDetail;
import com.novice.zsec_springboot.mapper.OrderDetailMapper;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.List;

@Slf4j
@Service
public class OrderDetailService {

    @Resource
    private OrderDetailMapper orderDetailMapper;

    public List<OrderDetail> selectByOrderId(Integer orderId) {
        return orderDetailMapper.selectByOrderId(orderId);
    }

    public void add(OrderDetail orderDetail) {
        orderDetailMapper.insert(orderDetail);
    }

    public void batchAdd(List<OrderDetail> orderDetails) {
        if (orderDetails != null && !orderDetails.isEmpty()) {
            orderDetailMapper.batchInsert(orderDetails);
        }
    }

    public BigDecimal calculateOrderTotal(Integer orderId) {
        List<OrderDetail> orderDetails = orderDetailMapper.selectByOrderId(orderId);
        BigDecimal total = BigDecimal.ZERO;
        for (OrderDetail detail : orderDetails) {
            total = total.add(detail.getTotalPrice());
        }
        return total;
    }
}
