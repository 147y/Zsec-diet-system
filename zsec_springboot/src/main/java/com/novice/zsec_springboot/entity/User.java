package com.novice.zsec_springboot.entity;

import lombok.Data;

import java.math.BigDecimal;
import java.util.Date;

@Data
public class User {
    private Integer id;//用户id
    private String userAccount;//用户账号
    private String userPassword;//用户密码
    private String userName;//用户姓名
    private String sex;//用户性别
    private String phone;//用户手机
    private String userImg;//用户头像
    private BigDecimal weight;//用户体重
    private BigDecimal height;//用户身高
    private Date birthDate;//用户生日
    private String address;//用户地址
    private String taste;//用户口味偏好
    private String taboo;//用户忌口
    private String goal;//用户饮食目标
}
