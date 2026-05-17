package com.novice.zsec_springboot.dto;

import com.novice.zsec_springboot.entity.Dish;
import com.novice.zsec_springboot.entity.DishFlavor;
import lombok.Data;

import java.util.List;

@Data
public class DishDTO extends Dish {
    private List<DishFlavor> flavors;
}
