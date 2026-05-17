package com.novice.zsec_springboot.controller;

import com.github.pagehelper.PageInfo;
import com.novice.zsec_springboot.common.R;
import com.novice.zsec_springboot.dto.DishDTO;
import com.novice.zsec_springboot.entity.Dish;
import com.novice.zsec_springboot.entity.Employee;
import com.novice.zsec_springboot.service.DishService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/dish")
public class DishController {

    @Resource
    private DishService dishService;

    //查询
    @GetMapping("/selectAll")
    public R<List<Dish>> selectAll(Dish dish) {
        List<Dish> list = dishService.selectAll(dish);
        return R.success(list);
    }

    @GetMapping("/selectById/{id}")
    public R<DishDTO> selectById(@PathVariable Integer id) {
        DishDTO dishDTO = dishService.selectById(id);
        return R.success(dishDTO);
    }

    @GetMapping("/selectPage")
    public R<PageInfo<Dish>> selectPage(Dish dish,
                                            @RequestParam(defaultValue = "1" ) Integer pageNum,
                                            @RequestParam(defaultValue = "10") Integer pageSize){
        PageInfo<Dish> pageInfo = dishService.selectPage(dish, pageNum, pageSize);
        return R.success(pageInfo);
    }


    //增加
    @PostMapping("/add")
    public R<String> add(@RequestBody DishDTO dishDTO) {
        dishService.addWithFlavors(dishDTO);
        return R.success("添加成功");
    }

    //更新
    @PutMapping("/update")
    public R<String> update(@RequestBody DishDTO dishDTO) {
        dishService.updateWithFlavors(dishDTO);
        return R.success("更新成功");
    }

    @DeleteMapping("/deleteById/{id}")
    public R<String> delete(@PathVariable Integer id) {
        dishService.deleteById(id);
        return R.success("删除成功");
    }

    @DeleteMapping("/deleteByIds")
    public R<String> deleteByIds(@RequestBody List<Integer> ids) {
        dishService.deleteByIds(ids);
        return R.success("删除成功");
    }

    // 上下架功能
    @PutMapping("/updateStatus")
    public R<String> updateStatus(@RequestParam Integer id, @RequestParam String status) {
        dishService.updateStatus(id, status);
        return R.success("状态更新成功");
    }



}
