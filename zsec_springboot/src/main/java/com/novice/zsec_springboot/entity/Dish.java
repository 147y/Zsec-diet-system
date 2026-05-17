package com.novice.zsec_springboot.entity;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class Dish {
    private Integer id;//菜品id
    private String name;//菜品名称
    private String imgUrl;//图片地址
    private String price;//价格
    private BigDecimal protein;//蛋白质
    private BigDecimal carbohydrate;//碳水化合物
    private BigDecimal fat;//脂肪
    private BigDecimal calorie;//卡路里
    private String taste;//口味
    private String taboo;//禁忌
    private String goal;//目标
    private String status;//状态
    private String description;//描述
}
