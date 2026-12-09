# Embedded

嵌入式开发是给具体硬件设备写底层软件，常见的有传感器终端、智能家居、无人机、机器人、车载电子和工业控制器。

比起纯写网页，嵌入式前期会折腾一点：要买开发板、看数据手册、查接线和时序，岗位数量也不如通用后端多。但反过来讲，软硬结合的技术生命周期长，在汽车电子、机器人和硬件厂商里的需求很稳，不容易被纯业务代码工具替代。

## 学习路线

<RoadmapView id="embedded" />

## 入门准备与安全习惯

- **语言**：先掌握 [C 语言](/languages/c) 的基础语法、指针、数组、结构体内存对齐、位运算和 `volatile`；不用等全部学完再上板，边写边调更容易理解。
- **硬件与接线**：准备电脑、数据线和一块资料齐全的开发板（STM32 或 ESP32），先搞清楚怎么供电、烧录和在线调试。认识电压、电流、供电和共地；**接线前务必断电**，查手册确认电压与电流限制；初期优先用板载 LED，外接 LED 注意串联限流电阻。万用表和逻辑分析仪前期可以先借实验室或学长的。

## 从裸机到系统

**单片机裸机开发**
STM32（ARM Cortex-M）在国内教学和校招里用得最多，ESP32 自带 Wi-Fi/BLE 适合做物联网创意项目。重点把这几块写熟：GPIO 点灯与按键、定时器和外部中断、PWM 调光/控电机、ADC 采模拟量、DMA 搬运，以及板级三大总线 **UART、I2C、SPI**（工业/车载方向再补 CAN / Modbus）。

硬件不工作时别乱猜，按顺序排错通常很快：**先查供电、共地、接线和引脚复用配置**，再用串口打印、打断点或逻辑分析仪看波形，同时翻芯片 Datasheet 对照寄存器和时序。

**按兴趣往下选方向（不用全学）**
- **MCU 固件与 RTOS**：外设和任务一多，裸机 `while(1)` 会很难维护，这时引入 **FreeRTOS** 或 **RT-Thread**，学任务调度、队列、信号量和互斥锁；
- **嵌入式 Linux**：目标中大厂驱动/BSP 岗可以往这条线走（不强求先学完完整 RTOS），补齐 [Linux](/core-skills/linux)、交叉编译、U-Boot、内核、设备树和字符设备驱动；
- **物联网与控制**：做联网设备就学 [HTTP](/core-skills/http) / MQTT 及设备认证加密；喜欢机器人和硬件控制就往 PWM、编码器反馈和 PID 闭环调参深入。

## 做点可复现的小作品

- **按键触发传感器采样**：用 STM32 或 ESP32 接按键、OLED 屏和温湿度/IMU 传感器，串口输出结果；不只测正常情况，也要测传感器断连时程序会不会卡死。用 [Git](/core-skills/git-github) 管代码，把板卡型号、接线、烧录步骤和测试记录写清楚，让别人能照着复现；
- **RTOS 多任务联网终端**：把采样、显示、按键和 MQTT 上报拆成独立任务，补上低功耗休眠和看门狗防死机；
- **软硬结合进阶项目**：做带编码器与 PID 调参的电机/平衡车控制、带 Bootloader 与 OTA 升级的设备，或者基于嵌入式 Linux 开发板的小系统。

## 参考资料

- [嵌入式学习指南（社区校友 @vow0328 维护）](https://github.com/vow0328/embedded-learning-guide)：更详细的分方向路线、项目和资料（采用 CC BY-NC-SA 4.0 协议）
- [FreeRTOS 官方文档](https://www.freertos.org/Documentation/RTOS_book.html)：免费提供的《Mastering the FreeRTOS Real Time Kernel》写得很清楚
- [ESP-IDF 中文编程指南](https://docs.espressif.com/projects/esp-idf/zh_CN/latest/)
- [Bootlin 嵌入式 Linux 讲义](https://bootlin.com/docs/)
