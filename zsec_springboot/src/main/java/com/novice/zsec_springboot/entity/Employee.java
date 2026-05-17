package com.novice.zsec_springboot.entity;

import lombok.Data;

@Data
public class Employee {

    private Integer id;//员工ID
    private String name;//员工姓名
    private String sex;//性别
    private String phone;//电话
    private String idCard;//身份证
    private String position;//职位
    private String status;//状态
    private String description;//描述

}
