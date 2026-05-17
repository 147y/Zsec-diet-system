package com.novice.zsec_springboot.entity;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class OrderDetail {
    private Integer id;//订单详情id
    private Integer orderId;//订单id
    private Integer dishId;//菜品id
    private String dishName;//菜品名称
    private String specName;//菜品规格名称
    private Integer quantity;//菜品数量
    private BigDecimal unitPrice;//菜品单价
    private BigDecimal totalPrice;//菜品总价
    private BigDecimal protein;//蛋白质
    private BigDecimal carbohydrate;//碳水化合物
    private BigDecimal fat;//脂肪
    private BigDecimal calorie;//卡路里
}