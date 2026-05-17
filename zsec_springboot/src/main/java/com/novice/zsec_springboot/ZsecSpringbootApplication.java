package com.novice.zsec_springboot;

import org.mybatis.spring.annotation.MapperScan;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@MapperScan("com.novice.zsec_springboot.mapper")
public class ZsecSpringbootApplication {

	public static void main(String[] args) {
		SpringApplication.run(ZsecSpringbootApplication.class, args);
	}
}
