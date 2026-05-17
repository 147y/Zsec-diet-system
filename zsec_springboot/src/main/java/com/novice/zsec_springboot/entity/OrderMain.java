package com.novice.zsec_springboot.entity;

import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

@Data
public class OrderMain {
    private Integer id;//订单编号
    private Integer userId;//用户编号
    private String userName;//用户姓名
    private String userPhone;//用户手机
    private Integer employeeId;//员工编号
    private String employeeName;//员工姓名
    private String employeePhone;//员工手机
    private String userAddress;//用户地址
    private BigDecimal orderPrice;//订单价格
    private Date startTime;//下单时间
    private Date endTime;//送达时间
    private String status;//订单状态
    private String description;//订单备注
}