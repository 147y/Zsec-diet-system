package com.novice.zsec_springboot.controller;

import com.novice.zsec_springboot.common.R;
import com.novice.zsec_springboot.entity.UserAddress;
import com.novice.zsec_springboot.service.UserAddressService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/userAddress")
public class UserAddressController {

    @Resource
    private UserAddressService userAddressService;

    @GetMapping("/selectAll/{userId}")
    public R<List<UserAddress>> selectAll(@PathVariable Integer userId) {
        List<UserAddress> list = userAddressService.selectAll(userId);
        return R.success(list);
    }

    @PostMapping("/add")
    public R<String> add(@RequestBody UserAddress userAddress) {
        userAddressService.add(userAddress);
        return R.success("添加成功");
    }

    @PutMapping("/update")
    public R<String> update(@RequestBody UserAddress userAddress) {
        userAddressService.update(userAddress);
        return R.success("更新成功");
    }

    @DeleteMapping("/deleteById/{id}")
    public R<String> delete(@PathVariable Integer id) {
        userAddressService.deleteById(id);
        return R.success("删除成功");
    }

    @PutMapping("/setDefault/{id}")
    public R<String> setDefault(@PathVariable Integer id, @RequestBody UserAddress userAddress) {
        userAddressService.setDefault(id, userAddress.getUserId());
        return R.success("设置默认成功");
    }
}
