package com.novice.zsec_springboot.entity;

import lombok.Data;

import java.util.Date;

@Data
public class UserAddress {
    private Integer id;//主键id
    private Integer userId;//用户id
    private String userName;//用户名
    private String userPhone;//用户电话
    private String province;//省份
    private String city;//城市
    private String district;//区县
    private String detailAddress;//详细地址
    private Integer isDefault;//是否默认地址
    private Date createTime;//创建时间
}
