# 🚀 快速开始

## 一分钟上手

### 1️⃣ 安装依赖（仅首次）

```bash
npm install
brew install geckodriver  # macOS
```

### 2️⃣ 查找图像 URL

```bash
npm run find "网页URL"
```

### 3️⃣ 下载高清图像

```bash
dezoomify-rs "找到的URL" output.jpg
```

## 📋 常用命令

```bash
# 无头模式（快速，推荐）
npm run find "https://example.com"

# 有头模式（可视化）
npm run find:gui "https://example.com"

# 自定义等待时间
node dezoomify-finder-headless.js "https://example.com" --wait=60000

# 切换到有头模式
node dezoomify-finder-headless.js "https://example.com" --headless=false
```

## 🎯 完整示例

### 大英博物馆

```bash
# 查找 URL
npm run find "https://www.britishmuseum.org/collection/object/E_Af1939-34-1"

# 下载图像（3572 x 5259 像素）
dezoomify-rs "https://media.britishmuseum.org/iiif/Repository/Documents/2014_10/14_18/0bd6e369_52b1_4fba_bea1_a3c4012e4752/00885565_001.ptif/info.json" british-museum.jpg
```

### 美国国家美术馆

```bash
# 查找 URL
npm run find "https://www.nga.gov/collection/art-object-page.46327.html"

# 下载图像
dezoomify-rs "https://api.nga.gov/iiif/316425f0-961b-4cff-b5f9-d7dc267f710c/info.json" nga-artwork.jpg
```

## ⚡ 工作流程

```
┌─────────────────────────────────────────────────────────────┐
│  1. 在浏览器中找到你想下载的高清图像页面                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  2. 复制页面 URL                                             │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  3. 运行: npm run find "URL"                                 │
│     脚本会自动：                                              │
│     • 启动 Firefox（使用你的 cookies）                        │
│     • 加载页面                                                │
│     • 捕获网络请求                                            │
│     • 识别可缩放图像 URL                                      │
│     • 提取 IIIF info.json                                    │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  4. 复制输出的 URL                                           │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  5. 运行: dezoomify-rs "URL" output.jpg                      │
│     dezoomify-rs 会：                                        │
│     • 下载所有图像瓦片                                        │
│     • 拼接成完整高清图像                                      │
│     • 保存为 output.jpg                                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  6. 完成！享受你的高清图像 🎉                                 │
└─────────────────────────────────────────────────────────────┘
```

## 🔥 Pro Tips

1. **使用无头模式**：更快，不会打开浏览器窗口
   ```bash
   npm run find "URL"
   ```

2. **遇到 Cloudflare？** 使用有头模式手动完成验证
   ```bash
   npm run find:gui "URL"
   ```

3. **页面加载慢？** 增加等待时间
   ```bash
   node dezoomify-finder-headless.js "URL" --wait=60000
   ```

4. **需要登录？** 先在 Firefox 中登录，脚本会自动使用你的会话

5. **批量下载？** 写个简单的脚本
   ```bash
   #!/bin/bash
   urls=(
     "https://example.com/page1"
     "https://example.com/page2"
     "https://example.com/page3"
   )
   
   for url in "${urls[@]}"; do
     npm run find "$url"
   done
   ```

## 🆘 遇到问题？

| 问题 | 解决方案 |
|------|---------|
| 未找到 Firefox | 确保已安装 Firefox |
| 未找到 geckodriver | `brew install geckodriver` |
| 未找到图像 URL | 尝试 `--wait=60000` 或 `--headless=false` |
| Cloudflare 验证 | 使用 `npm run find:gui` |
| 需要登录 | 先在 Firefox 中登录网站 |

## 📚 更多信息

- 详细文档：[README-FINDER.md](README-FINDER.md)
- Selenium 版本：[README-SELENIUM.md](README-SELENIUM.md)
- dezoomify-rs：https://github.com/lovasoa/dezoomify-rs

---

**Happy Downloading! 🎨**

