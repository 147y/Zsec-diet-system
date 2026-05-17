package com.novice.zsec_springboot.entity;

import lombok.Data;

@Data
public class DishFlavor {
    private Integer id;// 主键id
    private Integer dishId;// 菜品id
    private String name;// 名称
    private String type;// 类型
}
