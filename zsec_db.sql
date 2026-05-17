/*
 Navicat Premium Data Transfer

 Source Server         : localhost_3306
 Source Server Type    : MySQL
 Source Server Version : 90001 (9.0.1)
 Source Host           : localhost:3306
 Source Schema         : zsec_db

 Target Server Type    : MySQL
 Target Server Version : 90001 (9.0.1)
 File Encoding         : 65001

 Date: 17/05/2026 19:41:26
*/

SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

-- ----------------------------
-- Table structure for cart
-- ----------------------------
DROP TABLE IF EXISTS `cart`;
CREATE TABLE `cart`  (
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '购物车明细ID',
  `user_id` int NOT NULL COMMENT '用户ID',
  `dish_id` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '菜品ID',
  `dish_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '菜品名称',
  `spec_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '规格名称',
  `unit_price` decimal(10, 2) NOT NULL COMMENT '单价',
  `quantity` int NOT NULL DEFAULT 1 COMMENT '数量',
  `status` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '是否选中（1=是，0=否）',
  `remark` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NULL DEFAULT NULL COMMENT '商品备注',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '添加时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '购物车表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of cart
-- ----------------------------

-- ----------------------------
-- Table structure for dish
-- ----------------------------
DROP TABLE IF EXISTS `dish`;
CREATE TABLE `dish`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '菜品名称',
  `img_url` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '菜品图片',
  `price` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '价格',
  `status` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT '在售' COMMENT '状态（在售/下架），默认在售',
  `protein` decimal(10, 2) NULL DEFAULT NULL COMMENT '蛋白质(g)',
  `carbohydrate` decimal(10, 2) NULL DEFAULT NULL COMMENT '碳水(g)',
  `fat` decimal(10, 2) NULL DEFAULT NULL COMMENT '糖分(g)',
  `calorie` decimal(10, 2) NULL DEFAULT NULL COMMENT '热量（kcal）',
  `taste` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '口味偏好（酸/甜/苦/辣）（单选）',
  `taboo` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '忌口（豆类/海鲜类/坚果类/蛋类）',
  `goal` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '饮食目标（减脂/增肌）（单选）',
  `description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '描述',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 49 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '菜品信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of dish
-- ----------------------------
INSERT INTO `dish` VALUES (1, '香煎鸡胸肉', 'http://localhost:9090/files/download/1769177844139_ScreenShot_2026-01-23_221716_030.png', '38.00', '在售', 22.50, 3.20, 5.80, 165.00, '咸', '无', '增肌', '低脂高蛋白，煎至表皮金黄，肉质鲜嫩多汁，搭配黑胡椒提味。');
INSERT INTO `dish` VALUES (2, '清炒西兰花', 'http://localhost:9090/files/download/1769177869758_ScreenShot_2026-01-23_221745_233.png', '22.00', '在售', 4.10, 6.60, 0.40, 36.00, '甜', '无', '减脂', '翠绿爽口，保留蔬菜本味，低卡高纤维，适合减脂期食用。');
INSERT INTO `dish` VALUES (3, '番茄炒蛋', 'http://localhost:9090/files/download/1769177036079_ScreenShot_2026-01-23_220342_604.png', '18.00', '在售', 12.80, 5.60, 15.20, 198.00, '甜', '无', NULL, '经典家常菜，酸甜开胃，鸡蛋嫩滑，番茄浓郁，营养均衡。');
INSERT INTO `dish` VALUES (4, '蒜蓉秋葵', 'http://localhost:9090/files/download/1769177958523_ScreenShot_2026-01-23_221913_829.png', '26.00', '在售', 2.00, 7.10, 0.10, 37.00, '辣', '无', '减脂', '秋葵脆嫩，蒜蓉香气浓郁，低卡高营养，富含维生素与膳食纤维。');
INSERT INTO `dish` VALUES (5, '红烧牛肉', 'http://localhost:9090/files/download/1769178046140_ScreenShot_2026-01-23_222041_577.png', '58.00', '在售', 20.20, 4.50, 12.30, 203.00, '甜', '豆类/海鲜类', '增肌', '牛肉软烂入味，酱汁浓郁，富含蛋白质，搭配米饭绝佳。');
INSERT INTO `dish` VALUES (6, '凉拌菠菜', 'http://localhost:9090/files/download/1769178117458_ScreenShot_2026-01-23_222148_462.png', '16.00', '在售', 2.60, 4.50, 0.30, 28.00, '酸', '', '减脂', '菠菜焯水后凉拌，酸辣爽口，低卡高纤维，适合夏季食用。');
INSERT INTO `dish` VALUES (7, '清蒸鲈鱼', 'http://localhost:9090/files/download/1769178113347_ScreenShot_2026-01-23_222131_741.png', '68.00', '在售', 18.60, 0.50, 3.40, 105.00, '甜', '海鲜类', '增肌', '鲈鱼肉质细嫩，清蒸保留鲜味，低脂高蛋白，适合健身人群。');
INSERT INTO `dish` VALUES (8, '糙米饭', 'http://localhost:9090/files/download/1769176877496_ScreenShot_2026-01-23_220045_734.png', '12.00', '在售', 7.70, 77.90, 2.70, 354.00, '甜', '', NULL, '富含膳食纤维，饱腹感强，升糖指数低，适合控糖人群。');
INSERT INTO `dish` VALUES (9, '白灼虾', 'http://localhost:9090/files/download/1769177813754_ScreenShot_2026-01-23_221642_314.png', '52.00', '在售', 18.60, 2.80, 0.60, 93.00, '甜', '海鲜类', '增肌', '鲜虾白灼，保留原汁原味，高蛋白低脂肪，营养丰富。');
INSERT INTO `dish` VALUES (10, '水煮鸡胸肉', 'http://localhost:9090/files/download/1769177809142_ScreenShot_2026-01-23_221603_768.png', '32.00', '在售', 24.60, 0.00, 0.50, 105.00, '甜', '', '减脂', '低脂高蛋白，水煮保留营养，搭配酱料食用更美味。');
INSERT INTO `dish` VALUES (11, '清炒虾仁', 'http://localhost:9090/files/download/1769177676984_ScreenShot_2026-01-23_221429_587.png', '48.00', '在售', 16.80, 2.40, 4.20, 112.00, '鲜', '海鲜类', '增肌', '虾仁滑嫩，搭配青豆玉米，色彩丰富，营养均衡。');
INSERT INTO `dish` VALUES (12, '烤紫薯', 'http://localhost:9090/files/download/1769177689741_ScreenShot_2026-01-23_221444_835.png', '10.00', '在售', 2.30, 24.70, 0.20, 106.00, '甜', '', '减脂', '紫薯香甜软糯，富含花青素，低卡高纤维，适合作为主食。');
INSERT INTO `dish` VALUES (13, '酱牛肉', 'http://localhost:9090/files/download/1769177749031_ScreenShot_2026-01-23_221543_074.png', '62.00', '在售', 23.50, 3.20, 11.90, 206.00, '咸', '豆类/海鲜类', '增肌', '牛肉酱香浓郁，肉质紧实，高蛋白低脂肪，适合健身加餐。');
INSERT INTO `dish` VALUES (14, '清炒荷兰豆', 'http://localhost:9090/files/download/1769177719685_ScreenShot_2026-01-23_221512_998.png', '24.00', '在售', 2.50, 4.90, 0.30, 27.00, '甜', '', '减脂', '荷兰豆清脆爽口，搭配蒜蓉炒制，低卡高纤维，营养丰富。');
INSERT INTO `dish` VALUES (15, '番茄牛肉汤', 'http://localhost:9090/files/download/1769177723672_ScreenShot_2026-01-23_221504_589.png', '42.00', '在售', 15.60, 6.80, 8.20, 158.00, '酸', '豆类/海鲜类', NULL, '牛肉软烂，番茄酸甜，汤汁浓郁，富含蛋白质与维生素。');
INSERT INTO `dish` VALUES (16, '凉拌黄瓜', 'http://localhost:9090/files/download/1769177050597_ScreenShot_2026-01-23_220314_389.png', '12.00', '在售', 0.80, 2.90, 0.20, 15.00, '辣', '', '减脂', '黄瓜清脆，酸辣开胃，低卡无负担，适合夏季食用。');
INSERT INTO `dish` VALUES (17, '香煎三文鱼', 'http://localhost:9090/files/download/1769178318878_ScreenShot_2026-01-23_222511_585.png', '78.00', '在售', 20.40, 0.00, 13.40, 208.00, '咸', '海鲜类', '增肌', '三文鱼富含Omega-3，煎至表皮酥脆，肉质鲜嫩，营养丰富。');
INSERT INTO `dish` VALUES (18, '燕麦粥', 'http://localhost:9090/files/download/1769178214972_ScreenShot_2026-01-23_222317_528.png', '15.00', '在售', 10.30, 66.30, 6.90, 389.00, '甜', '', NULL, '燕麦软糯，富含膳食纤维，饱腹感强，适合作为早餐。');
INSERT INTO `dish` VALUES (19, '盐水鸭', 'http://localhost:9090/files/download/1769178323873_ScreenShot_2026-01-23_222437_731.png', '46.00', '在售', 15.50, 0.20, 9.30, 138.00, '咸', '', '增肌', '鸭肉咸香入味，肉质紧实，低脂高蛋白，适合佐餐。');
INSERT INTO `dish` VALUES (20, '清炒豆芽', 'http://localhost:9090/files/download/1769178338788_ScreenShot_2026-01-23_222445_709.png', '14.00', '在售', 2.90, 4.50, 0.10, 30.00, '甜', '', '减脂', '豆芽清脆，搭配韭菜炒制，低卡高纤维，营养丰富。');
INSERT INTO `dish` VALUES (21, '卤鸡腿', 'http://localhost:9090/files/download/1769177655280_ScreenShot_2026-01-23_221410_031.png', '32.00', '在售', 19.40, 0.00, 13.00, 181.00, '咸', '', '增肌', '鸡腿卤香浓郁，肉质鲜嫩，高蛋白高脂肪，适合健身加餐。');
INSERT INTO `dish` VALUES (22, '烤南瓜', 'http://localhost:9090/files/download/1769177335068_ScreenShot_2026-01-23_220848_015.png', '12.00', '在售', 1.70, 10.10, 0.10, 45.00, '甜', '', '减脂', '南瓜香甜软糯，富含胡萝卜素，低卡高纤维，适合作为主食。');
INSERT INTO `dish` VALUES (23, '酸菜鱼', 'http://localhost:9090/files/download/1769177385343_ScreenShot_2026-01-23_220937_732.png', '58.00', '在售', 17.20, 3.80, 8.60, 152.00, '辣', '海鲜类/坚果类', NULL, '鱼片嫩滑，酸菜酸爽，汤汁浓郁，富含蛋白质与维生素。');
INSERT INTO `dish` VALUES (24, '清炒娃娃菜', 'http://localhost:9090/files/download/1769177625598_ScreenShot_2026-01-23_221339_872.png', '18.00', '在售', 1.50, 4.60, 0.20, 25.00, '甜', '', '减脂', '娃娃菜清甜爽口，搭配蒜蓉炒制，低卡高纤维，营养丰富。');
INSERT INTO `dish` VALUES (25, '白切鸡', 'http://localhost:9090/files/download/1769177541744_ScreenShot_2026-01-23_221210_469.png', '48.00', '在售', 20.20, 0.00, 12.80, 193.00, '鲜', '', '增肌', '鸡肉鲜嫩多汁，搭配姜蒜蘸料，保留原汁原味，营养丰富。');
INSERT INTO `dish` VALUES (26, '小米粥', 'http://localhost:9090/files/download/1769177303269_ScreenShot_2026-01-23_220813_248.png', '10.00', '在售', 9.00, 75.10, 3.10, 358.00, '甜', '', NULL, '小米软糯，富含维生素B族，养胃健脾，适合作为早餐。');
INSERT INTO `dish` VALUES (27, '香辣虾', 'http://localhost:9090/files/download/1769177319715_ScreenShot_2026-01-23_220831_119.png', '62.00', '在售', 18.20, 3.60, 7.80, 156.00, '辣', '海鲜类', '增肌', '鲜虾香辣入味，表皮酥脆，肉质鲜嫩，富含蛋白质。');
INSERT INTO `dish` VALUES (28, '清炒茼蒿', 'http://localhost:9090/files/download/1769177472537_ScreenShot_2026-01-23_221108_070.png', '20.00', '在售', 1.90, 3.90, 0.30, 21.00, '甜', '', '减脂', '茼蒿清香爽口，搭配蒜蓉炒制，低卡高纤维，营养丰富。');
INSERT INTO `dish` VALUES (29, '红烧肉', 'http://localhost:9090/files/download/1769177360150_ScreenShot_2026-01-23_220911_910.png', '52.00', '在售', 17.00, 6.90, 40.40, 430.00, '甜', '', NULL, '五花肉肥而不腻，酱汁浓郁，富含蛋白质与脂肪，适合佐餐。');
INSERT INTO `dish` VALUES (30, '蒸山药', 'http://localhost:9090/files/download/1769177436961_ScreenShot_2026-01-23_221032_301.png', '16.00', '在售', 1.90, 12.40, 0.20, 57.00, '甜', '', '减脂', '山药软糯细腻，富含黏液蛋白，健脾养胃，适合作为主食。');
INSERT INTO `dish` VALUES (31, '葱爆羊肉', 'http://localhost:9090/files/download/1769177171144_ScreenShot_2026-01-23_220603_186.png', '48.00', '在售', 19.00, 2.20, 14.10, 203.00, '咸', '豆类/海鲜类', '增肌', '羊肉鲜嫩，葱香浓郁，富含蛋白质，适合冬季食用。');
INSERT INTO `dish` VALUES (32, '凉拌木耳', 'http://localhost:9090/files/download/1769177147392_ScreenShot_2026-01-23_220540_581.png', '18.00', '在售', 12.10, 35.70, 1.50, 205.00, '酸', '', '减脂', '木耳脆爽，酸辣开胃，富含膳食纤维，适合佐餐。');
INSERT INTO `dish` VALUES (33, '芝士焗虾', 'http://localhost:9090/files/download/1769177126943_ScreenShot_2026-01-23_220521_217.png', '72.00', '在售', 17.80, 3.20, 10.40, 186.00, '咸', '海鲜类', '增肌', '鲜虾铺以芝士焗烤，奶香浓郁，肉质鲜嫩，富含蛋白质与钙质。');
INSERT INTO `dish` VALUES (34, '清炒芦笋', 'http://localhost:9090/files/download/1769177105151_ScreenShot_2026-01-23_220447_938.png', '32.00', '在售', 2.20, 4.90, 0.10, 20.00, '甜', '', '减脂', '芦笋清脆爽口，搭配蒜蓉炒制，低卡高纤维，富含维生素。');
INSERT INTO `dish` VALUES (35, '酱肘子', 'http://localhost:9090/files/download/1769177267633_ScreenShot_2026-01-23_220740_733.png', '68.00', '在售', 22.50, 3.00, 18.80, 259.00, '咸', '', '增肌', '肘子酱香浓郁，肉质软烂，富含蛋白质与脂肪，适合佐餐。');
INSERT INTO `dish` VALUES (36, '烤玉米', 'http://localhost:9090/files/download/1769176624135_ScreenShot_2026-01-23_215654_759.png', '14.00', '在售', 4.00, 22.80, 1.20, 106.00, '甜', '', NULL, '玉米香甜软糯，富含膳食纤维，低卡高营养，适合作为主食。');
INSERT INTO `dish` VALUES (37, '水煮鱼', 'http://localhost:9090/files/download/1769176555094_ScreenShot_2026-01-23_215538_827.png', '68.00', '在售', 17.50, 4.00, 9.20, 160.00, '辣', '海鲜类/坚果类', NULL, '鱼片嫩滑，麻辣鲜香，汤汁浓郁，富含蛋白质与维生素。');
INSERT INTO `dish` VALUES (38, '清炒豆苗', 'http://localhost:9090/files/download/1769176549667_ScreenShot_2026-01-23_215447_864.png', '24.00', '在售', 4.00, 4.60, 0.80, 30.00, '甜', NULL, '减脂', '豆苗清香爽口，搭配蒜蓉炒制，低卡高纤维，营养丰富。');
INSERT INTO `dish` VALUES (39, '蜜汁叉烧', 'http://localhost:9090/files/download/1769176119646_ScreenShot_2026-01-23_213646_514.png', '52.00', '在售', 23.80, 7.80, 11.70, 221.00, '甜', NULL, '增肌', '猪肉叉烧，蜜汁入味，肉质鲜嫩，富含蛋白质，适合佐餐。');
INSERT INTO `dish` VALUES (40, '蒸芋头', 'http://localhost:9090/files/download/1769176444822_ScreenShot_2026-01-23_215354_143.png', '16.00', '停售', 2.10, 18.10, 0.20, 79.00, '甜', NULL, '减脂', '芋头软糯细腻，富含淀粉，饱腹感强，适合作为主食。');

-- ----------------------------
-- Table structure for dish_flavor
-- ----------------------------
DROP TABLE IF EXISTS `dish_flavor`;
CREATE TABLE `dish_flavor`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `dish_id` int NULL DEFAULT NULL COMMENT '所属菜品',
  `name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '口味类型',
  `type` varchar(60) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '口味选项',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 57 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '口味规格表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of dish_flavor
-- ----------------------------
INSERT INTO `dish_flavor` VALUES (50, 40, '甜度', '半糖/全糖');
INSERT INTO `dish_flavor` VALUES (51, 40, '分量', '小份/中份/大份');
INSERT INTO `dish_flavor` VALUES (52, 39, '甜度', '少蜜汁/蜜汁');
INSERT INTO `dish_flavor` VALUES (53, 39, '酱料', '蜜汁/酸梅汁');
INSERT INTO `dish_flavor` VALUES (54, 38, '份量', '中份/大份');
INSERT INTO `dish_flavor` VALUES (56, 37, '辣度', '微辣/中辣/重辣');

-- ----------------------------
-- Table structure for employee
-- ----------------------------
DROP TABLE IF EXISTS `employee`;
CREATE TABLE `employee`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '名称',
  `sex` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '性别',
  `phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '电话号码',
  `id_card` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '身份证号码',
  `position` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '工作职位',
  `status` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT '空闲' COMMENT '空闲/忙碌',
  `description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '介绍',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 31 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '员工信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of employee
-- ----------------------------
INSERT INTO `employee` VALUES (1, '李华强', '男', '13800138001', '110101199001011234', '厨师', '空闲', '从事厨师行业5年，擅长川湘菜系，工作细致有耐心。');
INSERT INTO `employee` VALUES (2, '王芬芳', '女', '13800138002', '110101199202022345', '厨师', '空闲', '拥有3年厨师经验，擅长面点制作，注重食材新鲜度。');
INSERT INTO `employee` VALUES (3, '张小强', '男', '13800138003', '110101198903033456', '厨师', '空闲', '从事餐饮行业6年，精通粤菜，能独立完成宴席菜品。');
INSERT INTO `employee` VALUES (4, '刘智敏', '女', '13800138004', '110101199104044567', '厨师', '空闲', '4年厨师经验，擅长创意融合菜，对菜品颜值有追求。');
INSERT INTO `employee` VALUES (5, '赵晓明', '女', '13800138005', '110101199305055678', '收银员', '空闲', '从事收银工作2年，熟悉各类支付方式，服务态度好。');
INSERT INTO `employee` VALUES (6, '陈明月', '男', '13800138006', '110101199406066789', '收银员', '空闲', '有3年收银经验，能快速处理高峰时段的结账需求。');
INSERT INTO `employee` VALUES (7, '杨丽', '女', '13800138007', '110101199507077890', '收银员', '空闲', '2年商超收银经验，熟悉库存核对，工作认真负责。');
INSERT INTO `employee` VALUES (8, '孙洁', '女', '13800138008', '110101199608088901', '保洁员', '空闲', '从事保洁工作4年，熟悉各类清洁工具使用，做事麻利。');
INSERT INTO `employee` VALUES (9, '周涛明', '男', '13800138009', '110101199709099012', '保洁员', '空闲', '3年物业保洁经验，擅长深度清洁，注重细节卫生。');
INSERT INTO `employee` VALUES (10, '吴燕', '女', '13800138010', '110101199810100123', '保洁员', '空闲', '2年酒店保洁经验，熟悉客房清洁流程，服务意识强。');
INSERT INTO `employee` VALUES (11, '郑润涛', '男', '13800138011', '110101199911111234', '保洁员', '空闲', '从事保洁3年，擅长公共区域清洁，能适应轮班制。');
INSERT INTO `employee` VALUES (12, '冯家佳', '女', '13800138012', '110101200012122345', '保洁员', '空闲', '1年保洁经验，学习能力强，能快速适应新环境。');
INSERT INTO `employee` VALUES (13, '马曾辉', '男', '13800138013', '110101199001013456', '配送员', '空闲', '从事配送工作3年，熟悉城市路线，配送准时率高。');
INSERT INTO `employee` VALUES (14, '高明磊', '男', '13800138014', '110101199102024567', '配送员', '空闲', '2年外卖配送经验，擅长应对恶劣天气，服务态度好。');
INSERT INTO `employee` VALUES (15, '林朝霞', '女', '13800138015', '110101199203035678', '配送员', '空闲', '1年生鲜配送经验，注重商品保鲜，沟通能力强。');
INSERT INTO `employee` VALUES (16, '郭志阳', '男', '13800138016', '110101199304046789', '配送员', '空闲', '3年快递配送经验，熟悉包裹分拣流程，效率较高。');
INSERT INTO `employee` VALUES (17, '何文静', '女', '13800138017', '110101199405057890', '配送员', '空闲', '2年商超配送经验，擅长大件商品搬运，责任心强。');
INSERT INTO `employee` VALUES (18, '罗志斌', '男', '13800138018', '110101199506068901', '配送员', '空闲', '从事配送4年，熟悉冷链运输要求，能严格遵守时效。');
INSERT INTO `employee` VALUES (19, '谢晓婷', '女', '13800138019', '110101199607079012', '配送员', '空闲', '1年社区配送经验，擅长和客户沟通，好评率高。');
INSERT INTO `employee` VALUES (20, '韩东', '男', '13800138020', '110101199708080123', '配送员', '空闲', '2年同城配送经验，熟悉电动车维护，能应对突发状况。');
INSERT INTO `employee` VALUES (21, '唐悦', '女', '13800138021', '110101199809091234', '配送员', '空闲', '3年鲜花配送经验，注重包装保护，服务细致周到。');
INSERT INTO `employee` VALUES (22, '袁明航', '男', '13800138022', '110101199910102345', '配送员', '空闲', '从事配送2年，擅长夜间配送，能适应高强度工作。');
INSERT INTO `employee` VALUES (23, '许萌', '女', '13800138023', '110101200011113456', '配送员', '空闲', '1年药品配送经验，熟悉温控要求，责任心极强。');
INSERT INTO `employee` VALUES (24, '邓凯', '男', '13800138024', '110101199012124567', '配送员', '空闲', '3年生鲜配送经验，擅长优化路线，配送效率较高。');
INSERT INTO `employee` VALUES (25, '蔡紫琪', '女', '13800138025', '110101199101015678', '配送员', '空闲', '2年服装配送经验，注重商品整洁，沟通能力好。');
INSERT INTO `employee` VALUES (26, '蒋鸿波', '男', '13800138026', '110101199202026789', '配送员', '空闲', '1年家具配送经验，擅长组装服务，客户满意度高。');
INSERT INTO `employee` VALUES (27, '沈磊', '男', '13800138027', '110101199303037890', '管理员', '空闲', '从事管理工作5年，擅长人员调度，有较强的团队协调能力。');
INSERT INTO `employee` VALUES (28, '梁晴', '女', '13800138028', '110101199404048901', '管理员', '空闲', '3年门店管理经验，熟悉库存管理，注重成本控制。');
INSERT INTO `employee` VALUES (29, '宋状伟', '男', '13800138029', '110101199505059012', '管理员', '空闲', '4年餐饮管理经验，擅长流程优化，提升门店运营效率。');
INSERT INTO `employee` VALUES (30, '柳如烟', '女', '13326650099', '110101199001011000', '收银员', '空闲', '5年米其林大厨，熟练并精通各种菜系。');

-- ----------------------------
-- Table structure for merchant
-- ----------------------------
DROP TABLE IF EXISTS `merchant`;
CREATE TABLE `merchant`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '商家名称',
  `username` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '商家账号',
  `password` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '商家密码',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 2 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '商家信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of merchant
-- ----------------------------
INSERT INTO `merchant` VALUES (1, '膳', 'zsec', '123456');

-- ----------------------------
-- Table structure for order_detail
-- ----------------------------
DROP TABLE IF EXISTS `order_detail`;
CREATE TABLE `order_detail`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `order_id` int NULL DEFAULT NULL COMMENT '订单ID',
  `dish_id` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '菜品ID',
  `dish_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '菜品名称',
  `spec_name` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '规格名称',
  `quantity` int NULL DEFAULT 1 COMMENT '菜品数量',
  `unit_price` decimal(10, 2) NULL DEFAULT NULL COMMENT '菜品基础单价',
  `total_price` decimal(10, 2) NULL DEFAULT NULL COMMENT '明细总价',
  PRIMARY KEY (`id`) USING BTREE,
  INDEX `idx_order_id`(`order_id` ASC) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 100 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '订单明细表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of order_detail
-- ----------------------------
INSERT INTO `order_detail` VALUES (58, 33, '40', '蒸芋头', '全糖/小份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (59, 33, '33', '芝士焗虾', '', 1, 72.00, 72.00);
INSERT INTO `order_detail` VALUES (60, 33, '31', '葱爆羊肉', '', 1, 48.00, 48.00);
INSERT INTO `order_detail` VALUES (61, 33, '30', '蒸山药', '', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (62, 34, '38', '清炒豆苗', '大份', 1, 24.00, 24.00);
INSERT INTO `order_detail` VALUES (63, 34, '22', '烤南瓜', '', 1, 12.00, 12.00);
INSERT INTO `order_detail` VALUES (64, 34, '14', '清炒荷兰豆', '', 1, 24.00, 24.00);
INSERT INTO `order_detail` VALUES (65, 34, '12', '烤紫薯', '', 1, 10.00, 10.00);
INSERT INTO `order_detail` VALUES (66, 35, '16', '凉拌黄瓜', '', 1, 12.00, 12.00);
INSERT INTO `order_detail` VALUES (67, 35, '40', '蒸芋头', '大份/半糖', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (68, 35, '34', '清炒芦笋', '', 1, 32.00, 32.00);
INSERT INTO `order_detail` VALUES (69, 35, '28', '清炒茼蒿', '', 1, 20.00, 20.00);
INSERT INTO `order_detail` VALUES (70, 36, '4', '蒜蓉秋葵', '', 1, 26.00, 26.00);
INSERT INTO `order_detail` VALUES (71, 36, '16', '凉拌黄瓜', '', 1, 12.00, 12.00);
INSERT INTO `order_detail` VALUES (72, 36, '29', '红烧肉', '', 1, 52.00, 52.00);
INSERT INTO `order_detail` VALUES (73, 36, '10', '水煮鸡胸肉', '', 1, 32.00, 32.00);
INSERT INTO `order_detail` VALUES (74, 36, '1', '香煎鸡胸肉', '', 1, 38.00, 38.00);
INSERT INTO `order_detail` VALUES (75, 37, '40', '蒸芋头', '全糖/小份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (76, 37, '38', '清炒豆苗', '大份', 1, 24.00, 24.00);
INSERT INTO `order_detail` VALUES (77, 37, '34', '清炒芦笋', '', 1, 32.00, 32.00);
INSERT INTO `order_detail` VALUES (78, 37, '29', '红烧肉', '', 1, 52.00, 52.00);
INSERT INTO `order_detail` VALUES (79, 38, '39', '蜜汁叉烧', '蜜汁/蜜汁', 1, 52.00, 52.00);
INSERT INTO `order_detail` VALUES (80, 38, '35', '酱肘子', '', 1, 68.00, 68.00);
INSERT INTO `order_detail` VALUES (81, 38, '30', '蒸山药', '', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (82, 38, '29', '红烧肉', '', 1, 52.00, 52.00);
INSERT INTO `order_detail` VALUES (83, 38, '26', '小米粥', '', 1, 10.00, 10.00);
INSERT INTO `order_detail` VALUES (84, 39, '40', '蒸芋头', '全糖/中份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (85, 40, '38', '清炒豆苗', '大份', 1, 24.00, 24.00);
INSERT INTO `order_detail` VALUES (86, 41, '35', '酱肘子', '', 1, 68.00, 68.00);
INSERT INTO `order_detail` VALUES (87, 42, '38', '清炒豆苗', '大份', 1, 24.00, 24.00);
INSERT INTO `order_detail` VALUES (88, 43, '40', '蒸芋头', '全糖/中份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (89, 44, '40', '蒸芋头', '全糖/小份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (90, 45, '32', '凉拌木耳', '', 1, 18.00, 18.00);
INSERT INTO `order_detail` VALUES (91, 46, '40', '蒸芋头', '全糖/小份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (92, 46, '32', '凉拌木耳', '', 1, 18.00, 18.00);
INSERT INTO `order_detail` VALUES (93, 46, '38', '清炒豆苗', '大份', 1, 24.00, 24.00);
INSERT INTO `order_detail` VALUES (94, 47, '40', '蒸芋头', '全糖/小份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (95, 48, '40', '蒸芋头', '全糖/小份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (96, 48, '40', '蒸芋头', '半糖/中份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (97, 49, '40', '蒸芋头', '全糖/小份', 1, 16.00, 16.00);
INSERT INTO `order_detail` VALUES (98, 49, '38', '清炒豆苗', '大份', 1, 24.00, 24.00);
INSERT INTO `order_detail` VALUES (99, 49, '35', '酱肘子', '', 1, 68.00, 68.00);

-- ----------------------------
-- Table structure for order_main
-- ----------------------------
DROP TABLE IF EXISTS `order_main`;
CREATE TABLE `order_main`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT 'ID',
  `user_id` int NULL DEFAULT NULL COMMENT '用户ID',
  `user_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '用户名称',
  `user_phone` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '用户电话',
  `employee_id` int NULL DEFAULT NULL COMMENT '配送员ID',
  `employee_phone` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '配送员电话',
  `employee_name` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '配送员姓名',
  `user_address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '用户地址',
  `order_price` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '订单总金额',
  `start_time` datetime NULL DEFAULT NULL COMMENT '下单时间',
  `end_time` datetime NULL DEFAULT NULL COMMENT '送达时间',
  `status` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '订单状态',
  `description` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL COMMENT '备注',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 50 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '订单主表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of order_main
-- ----------------------------
INSERT INTO `order_main` VALUES (33, 9, '郭阳', '13387744203', NULL, NULL, NULL, '广东省深圳市南山区科技园南区A栋', '157', '2026-01-28 01:22:00', NULL, '待接单', '');
INSERT INTO `order_main` VALUES (34, 9, '郭阳', '13387744202', 15, '13800138015', '林朝霞', '广东省广州市天河区天河城写字楼15层', '75', '2026-01-28 01:22:31', NULL, '配送中', '');
INSERT INTO `order_main` VALUES (35, 10, '陆晓诚', '13354523501', 16, '13800138016', '郭志阳', '四川省成都市锦江区春熙路步行街20号', '85', '2026-01-28 01:25:41', '2026-01-28 01:32:11', '已送达', '');
INSERT INTO `order_main` VALUES (36, 10, '陆晓诚', '13354523501', NULL, NULL, NULL, '湖北省武汉市武昌区东湖新技术开发区', '165', '2026-01-28 01:25:58', NULL, '待配送', '');
INSERT INTO `order_main` VALUES (37, 8, '杨俊宇', '13326652200', 24, '13800138024', '邓凯', '北京市北京市朝阳区建国门外大街甲6号', '129', '2026-01-28 01:27:29', NULL, '配送中', '');
INSERT INTO `order_main` VALUES (38, 8, '杨俊宇', '13326652200', NULL, NULL, NULL, '北京市北京市朝阳区建国门外大街甲6号', '203', '2026-01-28 01:27:46', NULL, '待接单', '');
INSERT INTO `order_main` VALUES (46, 9, '郭阳', '13387744203', NULL, NULL, NULL, '广东省深圳市南山区科技园南区A栋', '63', '2026-03-20 20:31:38', NULL, '待配送', '');
INSERT INTO `order_main` VALUES (47, 9, '郭阳', '13387744203', 22, '13800138022', '袁明航', '广东省深圳市南山区科技园南区A栋', '21', '2026-03-23 19:51:13', '2026-03-23 19:52:06', '已送达', '');
INSERT INTO `order_main` VALUES (48, 9, '郭阳', '13387744203', 25, '13800138025', '蔡紫琪', '广东省深圳市南山区科技园南区A栋', '37', '2026-03-25 13:45:38', '2026-03-25 13:45:57', '已送达', '');
INSERT INTO `order_main` VALUES (49, 9, '郭阳', '13387744203', 26, '13800138026', '蒋鸿波', '广东省深圳市南山区科技园南区A栋', '113', '2026-05-10 15:20:56', '2026-05-10 15:21:15', '已送达', '');

-- ----------------------------
-- Table structure for user
-- ----------------------------
DROP TABLE IF EXISTS `user`;
CREATE TABLE `user`  (
  `id` int NOT NULL AUTO_INCREMENT COMMENT '用户ID',
  `user_account` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户账号',
  `user_password` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户密码',
  `user_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '用户名',
  `sex` varchar(10) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '性别',
  `phone` varchar(30) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NOT NULL COMMENT '手机号',
  `user_img` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '用户头像',
  `weight` decimal(10, 2) NULL DEFAULT NULL COMMENT '体重',
  `height` decimal(10, 2) NULL DEFAULT NULL COMMENT '身高',
  `birth_date` date NULL DEFAULT NULL COMMENT '出生日期',
  `address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '地址',
  `taboo` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '忌口',
  `taste` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '口味偏好',
  `goal` varchar(100) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci NULL DEFAULT NULL COMMENT '饮食目标',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 11 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_unicode_ci COMMENT = '用户信息表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of user
-- ----------------------------
INSERT INTO `user` VALUES (8, '1003', 'e10adc3949ba59abbe56e057f20f883e', '杨俊宇', '男', '13326652200', 'http://localhost:9090/files/download/1769534824016_ScreenShot_2026-01-28_012430_432.png', 65.00, 175.00, '2001-01-28', NULL, '豆类/海鲜类', '甜', '增肌');
INSERT INTO `user` VALUES (9, '1001', 'e10adc3949ba59abbe56e057f20f883e', '郭阳', '女', '13387744201', 'http://localhost:9090/files/download/1769679923943_B5ygu4XFFXWW63b43378f4b32681a6eccc31fb2d9b35.png', 50.00, 162.00, '2026-01-25', NULL, '坚果类', '咸', '减脂');
INSERT INTO `user` VALUES (10, '1002', 'e10adc3949ba59abbe56e057f20f883e', '陆晓诚', '男', '13354523501', 'http://localhost:9090/files/download/1769534704401_ScreenShot_2026-01-28_012441_770.png', 77.00, 169.00, '2026-03-29', NULL, '海鲜类', '辣', '');

-- ----------------------------
-- Table structure for user_address
-- ----------------------------
DROP TABLE IF EXISTS `user_address`;
CREATE TABLE `user_address`  (
  `id` int UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '地址ID',
  `user_id` int NOT NULL COMMENT '用户ID',
  `user_name` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '收件人姓名',
  `user_phone` varchar(20) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '收件人电话',
  `province` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '省',
  `city` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '市',
  `district` varchar(50) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '区/县',
  `detail_address` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci NOT NULL COMMENT '详细地址',
  `is_default` int NOT NULL DEFAULT 0 COMMENT '是否默认地址（1=是，0=否）',
  `create_time` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '创建时间',
  PRIMARY KEY (`id`) USING BTREE
) ENGINE = InnoDB AUTO_INCREMENT = 12 CHARACTER SET = utf8mb4 COLLATE = utf8mb4_0900_ai_ci COMMENT = '地址表' ROW_FORMAT = Dynamic;

-- ----------------------------
-- Records of user_address
-- ----------------------------
INSERT INTO `user_address` VALUES (3, 9, '郭阳', '13387744201', '广东省', '珠海市', '香洲区', '文星酒店', 0, '2026-01-28 01:15:02');
INSERT INTO `user_address` VALUES (4, 9, '郭阳', '13387744202', '广东省', '广州市', '天河区', '天河城写字楼15层', 0, '2026-01-28 01:16:05');
INSERT INTO `user_address` VALUES (5, 9, '郭阳', '13387744203', '广东省', '深圳市', '南山区', '科技园南区A栋', 1, '2026-01-28 01:17:30');
INSERT INTO `user_address` VALUES (6, 8, '杨俊宇', '13326652200', '浙江省', '杭州市', '西湖区', '文三路创业大厦', 0, '2026-01-28 01:18:12');
INSERT INTO `user_address` VALUES (7, 8, '杨俊宇', '13326652200', '江苏省', '南京市', '玄武区', '珠江路数码广场', 0, '2026-01-28 01:19:45');
INSERT INTO `user_address` VALUES (8, 8, '杨俊宇', '13326652200', '北京市', '北京市', '朝阳区', '建国门外大街甲6号', 1, '2026-01-28 01:20:22');
INSERT INTO `user_address` VALUES (9, 10, '陆晓诚', '13354523501', '四川省', '成都市', '锦江区', '春熙路步行街20号', 1, '2026-01-28 01:21:08');
INSERT INTO `user_address` VALUES (10, 10, '陆晓诚', '13354523501', '湖北省', '武汉市', '武昌区', '东湖新技术开发区', 0, '2026-01-28 01:22:15');
INSERT INTO `user_address` VALUES (11, 10, '陆晓诚', '13354523501', '广东省', '珠海市', '香洲区', '文星酒店701号', 0, '2026-01-28 01:15:02');

SET FOREIGN_KEY_CHECKS = 1;
