package com.novice.zsec_springboot.mapper;

import com.novice.zsec_springboot.entity.DishFlavor;

import java.util.List;

public interface DishFlavorMapper {

    List<DishFlavor> selectByDishId(Integer dishId);
    void batchAdd(List<DishFlavor> dishFlavors);
    void deleteByDishId(Integer dishId);
}
