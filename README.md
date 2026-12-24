# StickS3 FallGuard 项目主页

腕戴式老人跌倒检测系统（M5Stack StickS3 / ESP32-S3）的静态项目主页，提供安卓 App 下载与浏览器在线烧录固件。

- 在线访问：https://ghostwaiter.github.io/stick-s3-fallguard-site/
- 托管方式：GitHub Pages，来源为 `main` 分支的 `/docs` 目录

## 页面内容

| 区块 | 说明 |
|---|---|
| 工作原理 | 失重 / 撞击 / 姿态三阶段判定 + 1D-CNN 复核、评分表、报警链路 |
| 在线烧录 | 基于 [ESP Web Tools](https://esphome.github.io/esp-web-tools/) 的浏览器一键烧录，附 bin 离线下载与自定义 WiFi 教程 |
| 安卓 App | `fallguard-v0.3-model.apk` 下载、安装步骤、旧版归档 |
| 网页版 App | 电脑网关 `fall_gateway.py` + 网页页面的压缩包下载与启动说明 |
| 常见问题 | 浏览器兼容、串口驱动、烧录失败、App 连接、占位配置说明、免责声明 |

## 目录结构

```
.
├── README.md
└── docs/                              # GitHub Pages 站点根目录
    ├── .nojekyll
    ├── index.html
    ├── assets/
    │   ├── css/style.css
    │   ├── js/main.js
    │   ├── img/favicon.svg
    │   └── vendor/esp-web-tools/      # esp-web-tools 10.5.2 dist/web（Apache-2.0）
    ├── firmware/
    │   ├── manifest.json              # ESP Web Tools 烧录清单
    │   ├── bootloader.bin             # 0x0
    │   ├── partitions.bin             # 0x8000
    │   ├── boot_app0.bin              # 0xE000
    │   ├── falldet.bin                # 0x10000，应用分区
    │   ├── falldet-merged.bin         # 0x0，8 MB 合并镜像
    │   └── falldet-source.zip         # 含占位配置的固件源码
    └── downloads/
        ├── fallguard-v0.3-model.apk
        ├── fallguard-web.zip          # fall_gateway.py + index.html
        ├── legacy/                    # v0.1 / v0.2 APK
        └── drivers/                   # CH9102 / CP210x 串口驱动
```

## 固件来源与重新构建

固件由 `ghostwaiter/stick-s3-Elderly-fall-check`（私有仓库）的 `falldet/` 编译而来。**公开固件不包含真实热点信息**，编译前已将 `falldet.ino` 第 69–71 行替换为占位值：

```cpp
static const char*    WIFI_SSID = "YourHotspot";
static const char*    WIFI_PASS = "YourPassword";
static const char*    PC_IP     = "192.168.4.2";
```

本机使用 Arduino IDE 2.3.6 自带的 `arduino-cli.exe` 与源项目的 `libraries/` 目录离线编译：

```bash
arduino-cli compile \
  --fqbn m5stack:esp32:m5stack_sticks3 \
  --libraries "D:/Files/zhihui/files_Arduino/stick_s5/libraries" \
  --output-dir build/out \
  build/falldet
```

编译产物约 1.34 MB 应用固件（占 flash 40%），分区偏移如下：

| 文件 | 写入偏移 | 来源 |
|---|---|---|
| `bootloader.bin` | `0x0` | `falldet.ino.bootloader.bin` |
| `partitions.bin` | `0x8000` | `falldet.ino.partitions.bin` |
| `boot_app0.bin` | `0xE000` | 板包 `tools/partitions/boot_app0.bin` |
| `falldet.bin` | `0x10000` | `falldet.ino.bin` |
| `falldet-merged.bin` | `0x0` | `falldet.ino.merged.bin` |

更新固件时替换 `docs/firmware/` 下对应 bin，并同步修改页面里的体积、日期、SHA-256 等文案。

## 本地预览

```bash
python -m http.server 8123 -d docs
# 浏览器打开 http://127.0.0.1:8123/
```

在线烧录需要桌面版 Chrome / Edge，且页面运行在 HTTPS 或 `localhost` 下。

## 第三方组件

- `docs/assets/vendor/esp-web-tools/`：[esp-web-tools](https://github.com/esphome/esp-web-tools) 10.5.2 的 `dist/web` 文件，Apache License 2.0，许可证见该目录下 `LICENSE`。
- `docs/downloads/drivers/`：WCH CH9102 与 Silicon Labs CP210x Windows 串口驱动，版权归各自厂商所有。

## 声明

本项目为嵌入式与边缘 AI 方向的学习与原型作品，不是医疗器械，不能替代专业看护、医疗监护或紧急呼叫服务。
