package com.novice.zsec_springboot.exception;


import com.novice.zsec_springboot.common.R;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseBody;

@Slf4j
@ControllerAdvice(basePackages = "com.novice.zsec_springboot.controller")
public class GlobalExceptionHandler {

    // 1. 捕获所有Exception类型的异常
    @ExceptionHandler(Exception.class)
    @ResponseBody
    public R<Void> handleException(Exception e) {
        log.error("系统异常：", e);
        return R.error("系统异常，请稍后重试");
    }

    @ExceptionHandler(CustomException.class)
    @ResponseBody
    public R<?> error(CustomException e){
        e.printStackTrace();
        return R.error(e.getCode(), e.getMsg());
    }
}
