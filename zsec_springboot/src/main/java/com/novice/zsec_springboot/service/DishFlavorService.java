package com.novice.zsec_springboot.service;

import com.novice.zsec_springboot.entity.DishFlavor;
import com.novice.zsec_springboot.mapper.DishFlavorMapper;
import jakarta.annotation.Resource;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DishFlavorService {
    @Resource
    private DishFlavorMapper dishFlavorMapper;

    public List<DishFlavor> selectByDishId(Integer dishId) {
        return dishFlavorMapper.selectByDishId(dishId);
    }

    public void batchAdd(List<DishFlavor> dishFlavors) {
        dishFlavorMapper.batchAdd(dishFlavors);
    }

    public void deleteByDishId(Integer dishId) {
        dishFlavorMapper.deleteByDishId(dishId);
    }
}
