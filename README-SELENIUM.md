# Dezoomify URL Finder - Selenium 版本

使用系统 Firefox 浏览器和用户配置文件来查找可缩放图像 URL。

## 特点

✅ 使用系统安装的 Firefox 浏览器  
✅ 自动加载你的 Firefox 配置文件（cookies、登录状态、扩展）  
✅ 绕过 Cloudflare 人机验证（使用真实浏览器会话）  
✅ 自动提取 IIIF info.json URL  
✅ 支持多种可缩放图像格式（IIIF、DeepZoom、Zoomify 等）

## 安装

### 1. 安装依赖

```bash
npm install selenium-webdriver
```

### 2. 安装 geckodriver

**macOS (使用 Homebrew):**
```bash
brew install geckodriver
```

**Linux:**
```bash
# Ubuntu/Debian
sudo apt-get install firefox-geckodriver

# 或手动下载
wget https://github.com/mozilla/geckodriver/releases/latest/download/geckodriver-linux64.tar.gz
tar -xzf geckodriver-linux64.tar.gz
sudo mv geckodriver /usr/local/bin/
```

**Windows:**
下载 [geckodriver](https://github.com/mozilla/geckodriver/releases) 并添加到 PATH

### 3. 确保已安装 Firefox

确保系统中已安装 Firefox 浏览器。

## 使用方法

### 基本用法

```bash
node dezoomify-finder-selenium.js "https://example.com/page-with-zoomable-image"
```

### 示例：大英博物馆

```bash
node dezoomify-finder-selenium.js "https://www.britishmuseum.org/collection/object/E_Af1939-34-1"
```

输出：
```
🔍 正在分析页面: https://www.britishmuseum.org/collection/object/E_Af1939-34-1

🦊 Firefox 路径: /Applications/Firefox.app/Contents/MacOS/firefox

📂 使用 Firefox 配置文件: /Users/xxx/Library/Application Support/Firefox/Profiles/xxx.default-release
💡 这将使用你的登录状态、cookies 和扩展

🚀 正在启动 Firefox...

📄 正在加载页面...

✅ 找到 IIIF 图像: https://media.britishmuseum.org/iiif/.../info.json

============================================================
📊 总共找到 1 个可缩放图像 URL

🎯 可用于 dezoomify-rs 的 URL:

[1] https://media.britishmuseum.org/iiif/.../info.json

💡 使用方法:
   dezoomify-rs "https://media.britishmuseum.org/iiif/.../info.json" output.jpg
============================================================
```

### 处理 Cloudflare 验证

如果遇到 Cloudflare 人机验证，脚本会自动检测并等待：

```
🚨 检测到 Cloudflare 人机验证！

👉 请在打开的浏览器窗口中：
   1. 完成人机验证
   2. 等待页面完全加载
   3. 如果有图像查看器，请点击打开

⏳ 脚本将等待 90 秒...
```

在浏览器窗口中完成验证后，脚本会自动继续。

## 下载高清图像

找到 URL 后，使用 dezoomify-rs 下载：

```bash
dezoomify-rs "找到的URL" output.jpg
```

例如：
```bash
dezoomify-rs "https://media.britishmuseum.org/iiif/Repository/Documents/2014_10/14_18/0bd6e369_52b1_4fba_bea1_a3c4012e4752/00885565_001.ptif/info.json" british-museum-artifact.jpg
```

## 工作原理

1. **启动系统 Firefox**：使用你的真实 Firefox 浏览器和配置文件
2. **加载页面**：访问目标网页，自动继承你的登录状态和 cookies
3. **监听网络请求**：通过 Performance API 捕获所有资源请求
4. **识别图像 URL**：检测 IIIF、DeepZoom、Zoomify 等格式
5. **提取基础 URL**：从瓦片 URL 中提取 info.json 等基础 URL

## 支持的图像格式

- ✅ IIIF (International Image Interoperability Framework)
- ✅ DeepZoom (.dzi)
- ✅ Zoomify
- ✅ IIPImage
- ✅ 其他瓦片图像格式

## 故障排除

### Firefox 未找到

确保 Firefox 安装在标准位置：
- macOS: `/Applications/Firefox.app`
- Linux: `/usr/bin/firefox`
- Windows: `C:\Program Files\Mozilla Firefox\firefox.exe`

### geckodriver 未找到

确保 geckodriver 在 PATH 中：
```bash
which geckodriver  # macOS/Linux
where geckodriver  # Windows
```

### 未找到配置文件

脚本会自动查找 Firefox 配置文件。如果找不到，会使用新的临时配置（无 cookies）。

### 页面需要手动交互

某些网站的图像查看器需要手动点击才能加载。在这种情况下：
1. 脚本会打开浏览器窗口
2. 手动点击图像查看器
3. 等待脚本完成分析

## 与其他版本的对比

| 版本 | 浏览器 | Cookies | Cloudflare | 推荐 |
|------|--------|---------|------------|------|
| **dezoomify-finder-selenium.js** | 系统 Firefox | ✅ 真实会话 | ✅ 绕过 | ⭐⭐⭐⭐⭐ |
| dezoomify-finder-firefox.js | Playwright Firefox | ⚠️ 需导入 | ❌ 被检测 | ⭐⭐ |
| dezoomify-finder.js | Playwright Chromium | ❌ 无 | ❌ 被检测 | ⭐ |

## 许可证

MIT

