package com.novice.zsec_springboot.service;

import com.github.pagehelper.PageHelper;
import com.github.pagehelper.PageInfo;
import com.novice.zsec_springboot.dto.DishDTO;
import com.novice.zsec_springboot.entity.Dish;
import com.novice.zsec_springboot.entity.DishFlavor;
import com.novice.zsec_springboot.entity.Employee;
import com.novice.zsec_springboot.mapper.DishMapper;
import com.novice.zsec_springboot.mapper.EmployeeMapper;
import jakarta.annotation.Resource;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.PostMapping;

import java.util.List;

@Slf4j
@Service
public class DishService {

    @Resource
    private DishMapper dishMapper;
    @Resource
    private DishFlavorService dishFlavorService;


    //查询
    public List<Dish> selectAll(Dish dish) {
        return dishMapper.selectAll(dish);
    }

    public DishDTO selectById(Integer id) {
        Dish dish = dishMapper.selectById(id);
        DishDTO dishDTO = new DishDTO();
        org.springframework.beans.BeanUtils.copyProperties(dish, dishDTO);
        List<DishFlavor> flavors = dishFlavorService.selectByDishId(id);
        dishDTO.setFlavors(flavors);
        return dishDTO;
    }

    public PageInfo<Dish> selectPage(Dish dish, Integer pageNum, Integer pageSize){
        PageHelper.startPage(pageNum, pageSize);
        List<Dish> list = dishMapper.selectAll(dish);
        return PageInfo.of(list);
    }


    public void add(Dish dish) {
        dishMapper.insert(dish);
    }

    @Transactional
    public void addWithFlavors(DishDTO dishDTO) {
        dishMapper.insert(dishDTO);
        Integer dishId = dishDTO.getId();
        log.info("新增菜品的id：{}", dishId);

        List<DishFlavor> flavors = dishDTO.getFlavors();
        log.info("前端传的flavors数量：{}", flavors.size());

        if(flavors != null && !flavors.isEmpty()){
            for(DishFlavor flavor : flavors){
                flavor.setDishId(dishId);
                log.info("要存的flavor：dishId={}, name={}, params={}",
                        flavor.getDishId(), flavor.getName(), flavor.getType());
            }
            dishFlavorService.batchAdd(flavors);
        }
    }


    public void update(Dish dish) {
        dishMapper.updateById(dish);
    }
    @Transactional
    public void updateWithFlavors(DishDTO dishDTO) {
        dishMapper.updateById(dishDTO);
        Integer dishId = dishDTO.getId();
        dishFlavorService.deleteByDishId(dishId);
        List<DishFlavor> flavors = dishDTO.getFlavors();
        if(flavors != null && !flavors.isEmpty()){
            for(DishFlavor flavor : flavors){
                flavor.setDishId(dishId);
            }
            dishFlavorService.batchAdd(flavors);
        }
    }

    public void deleteById(Integer id) {
        dishFlavorService.deleteByDishId(id);
        dishMapper.deleteById(id);
    }

    public void deleteByIds(List<Integer> ids) {
        for (Integer id : ids) {
            this.deleteById(id);
        }
    }

    public void updateStatus(Integer id, String status) {
        Dish dish = new Dish();
        dish.setId(id);
        dish.setStatus(status);
        dishMapper.updateStatus(dish);
    }

}
