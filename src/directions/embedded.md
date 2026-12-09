# Embedded

嵌入式开发（Embedded Systems）是为特定硬件平台编写贴近底层的软件，广泛存在于智能家居、物联网（IoT）、无人机、机器人、新能源汽车、工业控制与消费电子之中。

> 现实视角：嵌入式前期上手比纯 Web 开发硬核得多（需要买开发板、看数据手册、查电路与时序），岗位数量也不如通用后端大盘；但它的优势同样明显——**技术生命周期长、软硬结合护城河高、不容易被纯大模型写业务代码轻易取代**，在汽车电子、机器人与硬件制造大厂需求稳定。

## 学习路线

<RoadmapView id="embedded" />

## 分阶段学习建议

### 1. 扎实的 C 语言与基础硬件认知

嵌入式最核心的语言依然是 [C](/languages/c)（进阶会用到 [C++](/languages/cpp) 或 [Rust](/languages/rust)）：
- 吃透指针、结构体内存对齐、位运算、`volatile` / `const` / `static` 关键字、大小端与栈溢出问题；
- 能看懂基本原理图，理解上拉/下拉电阻、电平标准（3.3V / 5V）、PWM 波形以及万用表、逻辑分析仪的基本用法。

### 2. 单片机（MCU）裸机与核心外设

选一块生态成熟、资料丰富的开发板直接上手：
- **STM32（ARM Cortex-M 系列）**：国内嵌入式教学与就业绝对主力，配合 STM32CubeMX + HAL 库（或标准库/寄存器对照学习）快速理解外设原理；
- **ESP32**：自带 Wi-Fi / 蓝牙，极适合做物联网与智能硬件创意项目；
- 重点吃透 **GPIO、外部中断、定时器、PWM、ADC、DMA**，以及三大必会板级通信总线：**UART、I2C、SPI**（工业/车载方向再补 **CAN / Modbus**）。

### 3. 实时操作系统（RTOS）

当设备同时要采集传感器、刷屏幕、联网上报并响应按键时，裸机 `while(1)` 大循环会越来越难维护：
- 学习 **FreeRTOS**（或国内生态很好的 **RT-Thread**）；
- 理解任务调度、时间片与优先级反转、队列、信号量、互斥锁、软件定时器与堆内存管理。

### 4. 嵌入式 Linux 与驱动进阶（高薪分水岭）

如果你的目标是中大厂嵌入式软件 / BSP / 驱动岗，建议大三大四向嵌入式 Linux 进阶：
- 熟悉 [Linux](/core-skills/linux) 命令行、交叉编译工具链、Makefile/CMake；
- 理解启动链路：**Bootloader（U-Boot）→ Linux 内核 → 设备树（Device Tree）→ 根文件系统**；
- 编写字符设备驱动、理解平台总线模型、多线程应用与网络编程。

<LumNote>

不要只对着视频点亮一个 LED 就停了。学会直接读芯片的 **Datasheet（数据手册）** 和 **Reference Manual（参考手册）**，能独立把一块没教程的陌生传感器驱动起来，你就真正入门了。

</LumNote>

## 项目实战阶梯

1. **入门级：传感器监测终端** — 用 STM32 或 ESP32 驱动 OLED 屏幕 + 温湿度/IMU 传感器（I2C/SPI），实现按键切页与串口波形上报。
2. **进阶级：基于 RTOS 的多任务联网设备** — 使用 FreeRTOS 拆分采集、显示、MQTT 联网与按键任务，支持低功耗休眠、看门狗防死机和网页/手机端控制。
3. **简历级：软硬协同或嵌入式 Linux 系统** — 例如自主设计的平衡车/机械臂控制系统（带 PID 闭环调参）、支持 Bootloader + OTA 远程升级的 IoT 终端，或基于 Linux 开发板的音视频/边缘计算小系统。

## 精选资源

- [江协科技 STM32 教程](https://www.bilibili.com/) — 国内零基础入门 STM32 口碑极高的系统入门课
- [FreeRTOS 官方文档](https://www.freertos.org/Documentation/RTOS_book.html) — 免费的《Mastering the FreeRTOS Real Time Kernel》极其清晰
- [ESP-IDF 官方中文编程指南](https://docs.espressif.com/projects/esp-idf/zh_CN/latest/)
- [Bootlin 嵌入式 Linux 免费讲义](https://bootlin.com/docs/) — 全球嵌入式 Linux 工程师推崇的高质量材料
