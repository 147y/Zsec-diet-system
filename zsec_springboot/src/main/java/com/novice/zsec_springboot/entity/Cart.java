package com.novice.zsec_springboot.entity;

import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

@Data
public class Cart {
    private Integer id;//主键id
    private Integer userId;//用户id
    private Integer dishId;//菜品id
    private String dishName;//菜品名称
    private String specName;//规格名称
    private BigDecimal unitPrice;//单价
    private Integer quantity;//数量
    private String status;//状态
    private String remark;//备注
    private Date createTime;//创建时间

}
