package com.novice.zsec_springboot.controller;

import com.github.pagehelper.PageInfo;
import com.novice.zsec_springboot.common.R;
import com.novice.zsec_springboot.entity.Employee;
import com.novice.zsec_springboot.service.EmployeeService;
import jakarta.annotation.Resource;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/employee")
public class EmployeeController {

    @Resource
    private EmployeeService employeeService;

    //查询
    @GetMapping("/selectAll")
    public R<List<Employee>> selectAll(Employee employee) {
        List<Employee> list = employeeService.selectAll(employee);
        return R.success(list);
    }

    @GetMapping("/selectById/{id}")
    public R<Employee> selectById(@PathVariable Integer id) {
        Employee employee = employeeService.selectById(id);
        return R.success(employee);
    }

    @GetMapping("/selectPage")
    public R<PageInfo<Employee>> selectPage(Employee employee,
                                        @RequestParam(defaultValue = "1" ) Integer pageNum,
                                        @RequestParam(defaultValue = "10") Integer pageSize){
        PageInfo<Employee> pageInfo = employeeService.selectPage(employee, pageNum, pageSize);
        return R.success(pageInfo);
    }


    //增加
    @PostMapping("/add")
    public R<String> add(@RequestBody Employee employee) {
         employeeService.add(employee);
         return R.success("添加成功");
    }

    //更新
    @PutMapping("/update")
    public R<String> update(@RequestBody Employee employee) {
         employeeService.update(employee);
         return R.success("更新成功");
    }

    @DeleteMapping("/deleteById/{id}")
    public R<String> delete(@PathVariable Integer id) {
         employeeService.deleteById(id);
         return R.success("删除成功");
    }

    @DeleteMapping("/deleteByIds")
    public R<String> deleteByIds(@RequestBody List<Integer> ids) {
         employeeService.deleteByIds(ids);
         return R.success("删除成功");
    }

    // 获取空闲的配送员列表
    @GetMapping("/selectAvailableCouriers")
    public R<List<Employee>> selectAvailableCouriers() {
        List<Employee> list = employeeService.selectAvailableCouriers();
        return R.success(list);
    }

}
