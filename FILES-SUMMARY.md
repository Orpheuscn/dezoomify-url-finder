# 📁 文件总结

## 🎯 主要工具（推荐使用）

### 1. `dezoomify-finder-headless.js` ⭐⭐⭐⭐⭐
**最推荐的版本**

- **功能**：使用系统 Firefox 查找可缩放图像 URL
- **模式**：支持无头/有头模式切换
- **特点**：
  - ✅ 使用系统 Firefox + 用户配置文件
  - ✅ 自动继承 cookies 和登录状态
  - ✅ 绕过 Cloudflare 验证
  - ✅ 智能提取 IIIF info.json
  - ✅ 默认无头模式（快速）
  - ✅ 可切换有头模式（调试）

**使用方法**：
```bash
# 无头模式（默认）
npm run find "URL"
node dezoomify-finder-headless.js "URL"

# 有头模式
node dezoomify-finder-headless.js "URL" --headless=false

# 自定义等待时间
node dezoomify-finder-headless.js "URL" --wait=60000
```

---

### 2. `dezoomify-finder-selenium.js` ⭐⭐⭐⭐⭐
**有头模式专用版本**

- **功能**：与 headless 版本相同，但始终以有头模式运行
- **适用场景**：
  - 需要可视化调试
  - 需要手动完成 Cloudflare 验证
  - 需要手动点击图像查看器

**使用方法**：
```bash
npm run find:gui "URL"
node dezoomify-finder-selenium.js "URL"
```

---

## 📚 旧版本（不推荐）

### 3. `dezoomify-finder-firefox.js` ⭐⭐
**Playwright + Firefox cookies 版本**

- **问题**：
  - ❌ 使用 Playwright 的 Firefox（不是系统 Firefox）
  - ❌ 需要手动导入 cookies
  - ❌ 容易被 Cloudflare 检测
  - ❌ Cookie 格式转换复杂

**不推荐使用**，仅作参考。

---

### 4. `dezoomify-finder.js` ⭐
**原始 Playwright + Chromium 版本**

- **问题**：
  - ❌ 使用 Playwright 的 Chromium
  - ❌ 无 cookies 支持
  - ❌ 容易被 Cloudflare 检测

**不推荐使用**，仅作参考。

---

### 5. `dezoomify-finder-simple.js`
**简化版本（未完成）**

- 实验性质，未完成
- 不推荐使用

---

## 📖 文档文件

### `README-FINDER.md`
**完整使用文档**

- 详细的安装步骤
- 使用方法和示例
- 高级选项说明
- 故障排除指南
- 版本对比表

### `README-SELENIUM.md`
**Selenium 版本专用文档**

- 专门针对 `dezoomify-finder-selenium.js`
- 详细的技术说明
- 工作原理解释

### `QUICK-START.md`
**快速开始指南**

- 一分钟上手
- 常用命令
- 完整示例
- 工作流程图
- Pro Tips

### `FILES-SUMMARY.md`（本文件）
**文件总结**

- 所有文件的说明
- 推荐使用的版本
- 快速参考

---

## 🎯 推荐使用方案

### 日常使用（快速）
```bash
npm run find "URL"
```
使用 `dezoomify-finder-headless.js` 的无头模式

### 调试/验证（可视化）
```bash
npm run find:gui "URL"
```
使用 `dezoomify-finder-selenium.js` 的有头模式

### 遇到 Cloudflare
```bash
npm run find:gui "URL"
```
使用有头模式手动完成验证

---

## 📦 package.json 脚本

```json
{
  "scripts": {
    "find": "node dezoomify-finder-headless.js",
    "find:headless": "node dezoomify-finder-headless.js",
    "find:gui": "node dezoomify-finder-selenium.js",
    "find:old": "node dezoomify-finder.js"
  }
}
```

---

## 🔧 依赖关系

### 必需依赖
- `selenium-webdriver`: WebDriver 客户端
- `geckodriver`: Firefox WebDriver（需单独安装）
- Firefox 浏览器（系统安装）

### 可选依赖（旧版本）
- `playwright`: 用于旧版本
- `better-sqlite3`: 用于读取 Firefox cookies（旧版本）

---

## 📊 功能对比表

| 功能 | headless.js | selenium.js | firefox.js | finder.js |
|------|-------------|-------------|------------|-----------|
| 系统 Firefox | ✅ | ✅ | ❌ | ❌ |
| 用户配置文件 | ✅ | ✅ | ⚠️ | ❌ |
| 无头模式 | ✅ | ❌ | ✅ | ✅ |
| 有头模式 | ✅ | ✅ | ✅ | ✅ |
| 绕过 Cloudflare | ✅ | ✅ | ❌ | ❌ |
| IIIF 提取 | ✅ | ✅ | ❌ | ❌ |
| 推荐度 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐ |

---

## 🎓 学习路径

1. **快速上手**：阅读 `QUICK-START.md`
2. **深入了解**：阅读 `README-FINDER.md`
3. **技术细节**：阅读 `README-SELENIUM.md`
4. **查看代码**：
   - 先看 `dezoomify-finder-headless.js`
   - 再看 `dezoomify-finder-selenium.js`
   - 对比旧版本了解改进

---

## 🚀 下一步

1. 安装依赖：`npm install && brew install geckodriver`
2. 测试运行：`npm run find "https://www.britishmuseum.org/collection/object/E_Af1939-34-1"`
3. 下载图像：`dezoomify-rs "找到的URL" output.jpg`

**Happy Downloading! 🎨**

