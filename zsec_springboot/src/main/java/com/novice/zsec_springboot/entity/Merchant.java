package com.novice.zsec_springboot.entity;

import lombok.Data;

@Data
public class Merchant {
    private Integer id;//商家id
    private String name;//商家名称
    private String username;//用户名
    private String password;//密码
}
