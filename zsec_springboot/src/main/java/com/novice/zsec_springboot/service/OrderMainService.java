package com.novice.zsec_springboot.service;

import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import com.novice.zsec_springboot.entity.OrderMain;
import com.novice.zsec_springboot.mapper.OrderMainMapper;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.Date;
import java.util.List;

@Slf4j
@Service
public class OrderMainService {

    @Resource
    private OrderMainMapper orderMainMapper;
    @Resource
    private OrderDetailService orderDetailService;

    //查询
    public List<OrderMain> selectAll(OrderMain orderMain) {
        return orderMainMapper.selectAll(orderMain);
    }

    public OrderMain selectById(Integer id) {
        return orderMainMapper.selectById(id);
    }

    public PageInfo<OrderMain> selectPage(OrderMain orderMain, Integer pageNum, Integer pageSize) {
        PageHelper.startPage(pageNum, pageSize);
        List<OrderMain> list = orderMainMapper.selectAll(orderMain);
        return PageInfo.of(list);
    }

    public List<OrderMain> selectByStatus(List<String> statusList) {
        return orderMainMapper.selectByStatus(statusList);
    }

    public void acceptOrder(Integer orderId) {
        OrderMain orderMain = new OrderMain();
        orderMain.setId(orderId);
        orderMain.setStatus("待配送");
        orderMainMapper.updateStatus(orderMain);
    }

    public void cancelOrder(Integer orderId) {
        OrderMain orderMain = new OrderMain();
        orderMain.setId(orderId);
        orderMain.setStatus("已取消");
        orderMain.setEndTime(new Date());
        orderMainMapper.updateStatus(orderMain);
    }

    public void assignDelivery(Integer orderId, Integer employeeId, String employeeName, String employeePhone) {
        OrderMain orderMain = new OrderMain();
        orderMain.setId(orderId);
        orderMain.setStatus("配送中");
        orderMain.setEmployeeId(employeeId);
        orderMain.setEmployeeName(employeeName);
        orderMain.setEmployeePhone(employeePhone);
        orderMainMapper.updateStatus(orderMain);
    }

    public void completeDelivery(Integer orderId) {
        OrderMain orderMain = new OrderMain();
        orderMain.setId(orderId);
        orderMain.setStatus("已送达");
        orderMain.setEndTime(new Date());
        orderMainMapper.updateStatus(orderMain);
    }

    public void add(OrderMain orderMain) {
        orderMain.setStartTime(new Date());
        orderMain.setStatus("待接单");
        orderMainMapper.insert(orderMain);
    }

    public void update(OrderMain orderMain) {
        orderMainMapper.updateById(orderMain);
    }

    public void updateOrderTotal(Integer orderId) {
        BigDecimal total = orderDetailService.calculateOrderTotal(orderId);
        OrderMain orderMain = new OrderMain();
        orderMain.setId(orderId);
        orderMain.setOrderPrice(total);
        orderMainMapper.updateById(orderMain);
    }
}