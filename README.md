# Dezoomify URL Finder 🔍

自动查找网页中的可缩放图像 URL，支持 IIIF、DeepZoom、Zoomify 等格式。

## 🌟 特点

✅ **使用系统 Firefox**：使用你已安装的 Firefox 浏览器  
✅ **自动继承会话**：使用你的 cookies、登录状态和扩展  
✅ **绕过 Cloudflare**：使用真实浏览器会话避免被检测  
✅ **智能提取**：自动从瓦片 URL 提取 IIIF info.json  
✅ **无头/有头模式**：支持后台运行或可视化调试  
✅ **多格式支持**：IIIF、DeepZoom、Zoomify、IIPImage 等

## 📦 安装

### 1. 安装 Node.js 依赖

```bash
npm install
```

### 2. 安装 geckodriver

**macOS:**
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

## 🚀 使用方法

### 方式 1：无头模式（推荐，快速）

```bash
npm run find "https://example.com/page-with-image"
```

或直接运行：
```bash
node dezoomify-finder-headless.js "https://example.com/page-with-image"
```

### 方式 2：有头模式（可视化，适合调试）

```bash
npm run find:gui "https://example.com/page-with-image"
```

或直接运行：
```bash
node dezoomify-finder-selenium.js "https://example.com/page-with-image"
```

### 方式 3：无头模式切换到有头模式

```bash
node dezoomify-finder-headless.js "https://example.com" --headless=false
```

## 📝 实际示例

### 示例 1：大英博物馆

```bash
npm run find "https://www.britishmuseum.org/collection/object/E_Af1939-34-1"
```

输出：
```
🔍 正在分析页面: https://www.britishmuseum.org/collection/object/E_Af1939-34-1

🦊 Firefox 路径: /Applications/Firefox.app/Contents/MacOS/firefox
🎭 模式: 无头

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

### 示例 2：美国国家美术馆

```bash
npm run find "https://www.nga.gov/collection/art-object-page.46327.html"
```

输出：
```
✅ 找到 IIIF 图像: https://api.nga.gov/iiif/316425f0-961b-4cff-b5f9-d7dc267f710c/info.json
```

## 🎯 下载高清图像

找到 URL 后，使用 dezoomify-rs 下载：

```bash
dezoomify-rs "找到的URL" output.jpg
```

完整示例：
```bash
# 1. 查找 URL
npm run find "https://www.britishmuseum.org/collection/object/E_Af1939-34-1"

# 2. 下载图像
dezoomify-rs "https://media.britishmuseum.org/iiif/Repository/Documents/2014_10/14_18/0bd6e369_52b1_4fba_bea1_a3c4012e4752/00885565_001.ptif/info.json" british-museum.jpg
```

## ⚙️ 高级选项

### 自定义等待时间

```bash
node dezoomify-finder-headless.js "https://example.com" --wait=60000
```

### 切换有头/无头模式

```bash
# 无头模式（默认）
node dezoomify-finder-headless.js "https://example.com"

# 有头模式
node dezoomify-finder-headless.js "https://example.com" --headless=false
```

### 组合选项

```bash
node dezoomify-finder-headless.js "https://example.com" --headless=false --wait=60000
```

## 🔧 处理 Cloudflare 验证

如果遇到 Cloudflare 人机验证：

### 无头模式
脚本会检测到验证并提示：
```
🚨 检测到 Cloudflare 人机验证！
⚠️  无头模式无法完成人机验证
💡 建议使用有头模式: node dezoomify-finder-selenium.js
```

### 有头模式
脚本会等待你手动完成验证：
```
🚨 检测到 Cloudflare 人机验证！
👉 请在打开的浏览器窗口中：
   1. 完成人机验证
   2. 等待页面完全加载
   3. 如果有图像查看器，请点击打开

⏳ 脚本将等待 90 秒...
```

## 📊 支持的图像格式

- ✅ **IIIF** (International Image Interoperability Framework)
  - 自动提取 info.json URL
  - 支持 IIIF Image API 2.0 和 3.0
- ✅ **DeepZoom** (.dzi)
- ✅ **Zoomify**
- ✅ **IIPImage**
- ✅ 其他基于瓦片的图像格式

## 🆚 版本对比

| 文件 | 浏览器 | 模式 | Cookies | Cloudflare | 推荐度 |
|------|--------|------|---------|------------|--------|
| **dezoomify-finder-headless.js** | 系统 Firefox | 无头/有头 | ✅ 真实会话 | ✅ 绕过 | ⭐⭐⭐⭐⭐ |
| **dezoomify-finder-selenium.js** | 系统 Firefox | 有头 | ✅ 真实会话 | ✅ 绕过 | ⭐⭐⭐⭐⭐ |
| dezoomify-finder-firefox.js | Playwright Firefox | 有头 | ⚠️ 需导入 | ❌ 被检测 | ⭐⭐ |
| dezoomify-finder.js | Playwright Chromium | 有头 | ❌ 无 | ❌ 被检测 | ⭐ |

**推荐使用：**
- 日常使用：`dezoomify-finder-headless.js`（无头模式，快速）
- 调试/验证：`dezoomify-finder-selenium.js` 或 `dezoomify-finder-headless.js --headless=false`

## 🛠️ 故障排除

### Firefox 未找到
确保 Firefox 安装在标准位置或在 PATH 中。

### geckodriver 未找到
```bash
which geckodriver  # macOS/Linux
where geckodriver  # Windows
```

### 未找到图像 URL
1. 尝试增加等待时间：`--wait=60000`
2. 使用有头模式查看页面：`--headless=false`
3. 某些网站需要手动点击图像查看器

### 页面需要登录
脚本会自动使用你的 Firefox 配置文件，包括登录状态。确保你在 Firefox 中已登录目标网站。

## 📄 许可证

MIT

