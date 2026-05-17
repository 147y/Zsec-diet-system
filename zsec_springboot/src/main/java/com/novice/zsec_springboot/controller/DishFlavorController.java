package com.novice.zsec_springboot.controller;

import com.novice.zsec_springboot.common.R;
import com.novice.zsec_springboot.entity.DishFlavor;
import com.novice.zsec_springboot.service.DishFlavorService;
import jakarta.annotation.Resource;
import org.apache.ibatis.annotations.Delete;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/dishFlavor")
public class DishFlavorController {
    @Resource
    private DishFlavorService dishFlavorService;

    @GetMapping("/selectByDishId/{dishId}")
    public R<List<DishFlavor>> selectByDishId(@PathVariable Integer dishId) {
        List<DishFlavor> list = dishFlavorService.selectByDishId(dishId);
        return R.success(list);
    }

    @PostMapping("/batchAdd")
    public R<String> batchAdd(@RequestBody List<DishFlavor> dishFlavors) {
        dishFlavorService.batchAdd(dishFlavors);
        return R.success("添加成功");
    }

    @DeleteMapping("/deleteByDishId/{dishId}")
    public R<String> deleteByDishId(@PathVariable Integer dishId) {
        dishFlavorService.deleteByDishId(dishId);
        return R.success("删除成功");
    }
}
