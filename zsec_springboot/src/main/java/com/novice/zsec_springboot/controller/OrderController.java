package com.novice.zsec_springboot.controller;

import com.github.pagehelper.PageInfo;
import com.novice.zsec_springboot.common.R;
import com.novice.zsec_springboot.entity.OrderDetail;
import com.novice.zsec_springboot.entity.OrderMain;
import com.novice.zsec_springboot.service.OrderDetailService;
import com.novice.zsec_springboot.service.OrderMainService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

import java.util.Arrays;
import java.util.List;

@RestController
@RequestMapping("/order")
public class OrderController {

    @Resource
    private OrderMainService orderMainService;
    @Resource
    private OrderDetailService orderDetailService;

    //查询所有订单
    @GetMapping("/selectAll")
    public R<List<OrderMain>> selectAll(OrderMain orderMain) {
        List<OrderMain> list = orderMainService.selectAll(orderMain);
        return R.success(list);
    }

    //根据ID查询订单
    @GetMapping("/selectById/{id}")
    public R<OrderMain> selectById(@PathVariable Integer id) {
        OrderMain orderMain = orderMainService.selectById(id);
        return R.success(orderMain);
    }

    //分页查询订单
    @GetMapping("/selectPage")
    public R<PageInfo<OrderMain>> selectPage(OrderMain orderMain,
                                            @RequestParam(defaultValue = "1") Integer pageNum,
                                            @RequestParam(defaultValue = "10") Integer pageSize) {
        PageInfo<OrderMain> pageInfo = orderMainService.selectPage(orderMain, pageNum, pageSize);
        return R.success(pageInfo);
    }

    //查询待配送和配送中的订单
    @GetMapping("/selectDeliveryOrders")
    public R<List<OrderMain>> selectDeliveryOrders() {
        List<String> statusList = Arrays.asList("待配送", "配送中");
        List<OrderMain> list = orderMainService.selectByStatus(statusList);
        return R.success(list);
    }

    //查询订单详情
    @GetMapping("/selectDetail/{orderId}")
    public R<List<OrderDetail>> selectDetail(@PathVariable Integer orderId) {
        List<OrderDetail> list = orderDetailService.selectByOrderId(orderId);
        return R.success(list);
    }

    //接受订单
    @PutMapping("/acceptOrder/{orderId}")
    public R<String> acceptOrder(@PathVariable Integer orderId) {
        orderMainService.acceptOrder(orderId);
        return R.success("订单已接受");
    }

    //取消订单
    @PutMapping("/cancelOrder/{orderId}")
    public R<String> cancelOrder(@PathVariable Integer orderId) {
        orderMainService.cancelOrder(orderId);
        return R.success("订单已取消");
    }

    //分配配送员
    @PutMapping("/assignDelivery")
    public R<String> assignDelivery(@RequestParam Integer orderId, 
                                   @RequestParam Integer employeeId, 
                                   @RequestParam String employeeName, 
                                   @RequestParam String employeePhone) {
        orderMainService.assignDelivery(orderId, employeeId, employeeName, employeePhone);
        return R.success("配送员已分配");
    }

    //订单送达
    @PutMapping("/completeDelivery/{orderId}")
    public R<String> completeDelivery(@PathVariable Integer orderId) {
        orderMainService.completeDelivery(orderId);
        return R.success("订单已送达");
    }

    //新增订单
    @PostMapping("/add")
    public R<String> add(@RequestBody OrderMain orderMain) {
        orderMainService.add(orderMain);
        return R.success("订单已添加");
    }

    //更新订单
    @PutMapping("/update")
    public R<String> update(@RequestBody OrderMain orderMain) {
        orderMainService.update(orderMain);
        return R.success("订单已更新");
    }

    //更新订单总金额
    @PutMapping("/updateOrderTotal/{orderId}")
    public R<String> updateOrderTotal(@PathVariable Integer orderId) {
        orderMainService.updateOrderTotal(orderId);
        return R.success("订单总金额已更新");
    }

    //批量添加订单详情
    @PostMapping("/batchAddOrderDetail")
    public R<String> batchAddOrderDetail(@RequestBody List<OrderDetail> orderDetails) {
        orderDetailService.batchAdd(orderDetails);
        return R.success("订单详情已批量添加");
    }

}