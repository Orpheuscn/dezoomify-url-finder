#!/usr/bin/env node

/**
 * Dezoomify URL Finder - 无头 Firefox 版本
 * 使用系统 Firefox 浏览器的无头模式和用户配置文件
 */

const { Builder, By, until } = require('selenium-webdriver');
const firefox = require('selenium-webdriver/firefox');
const path = require('path');
const os = require('os');
const fs = require('fs');

// 复用函数
function isZoomableImage(url) {
    const patterns = [
        /\.dzi$/i,
        /\/info\.json$/i,
        /ImageProperties\.xml$/i,
        /\/deepzoom\//i,
        /\/zoomify\//i,
        /\/iip\?/i,
        /\/iiif\//i,
        /\/tile\//i,
        /\/pyramid\//i
    ];
    return patterns.some(pattern => pattern.test(url));
}

// 从 IIIF 图像 URL 提取基础 URL
function extractIIIFBase(url) {
    // IIIF 图像 API URL 格式: {scheme}://{server}{/prefix}/{identifier}/{region}/{size}/{rotation}/{quality}.{format}
    // 我们需要提取到 {identifier} 为止
    const match = url.match(/(https?:\/\/[^\/]+\/.*?)\/(?:full|[0-9,]+)\/(?:[0-9,!]+|full|max|\^max)\/[0-9]+\/[^\/]+\.[^\/]+$/);
    if (match) {
        return match[1] + '/info.json';
    }
    return null;
}

function processUrl(url) {
    try {
        const urlObj = new URL(url);
        urlObj.hash = '';
        return urlObj.toString();
    } catch {
        return url;
    }
}

function deduplicateUrls(urls) {
    const seen = new Set();
    return urls.filter(url => {
        const normalized = url.toLowerCase().replace(/[?#].*$/, '');
        if (seen.has(normalized)) return false;
        seen.add(normalized);
        return true;
    });
}

// 查找 Firefox 可执行文件
function findFirefoxBinary() {
    const possiblePaths = [
        '/Applications/Firefox.app/Contents/MacOS/firefox',
        '/usr/bin/firefox',
        '/usr/local/bin/firefox',
        'C:\\Program Files\\Mozilla Firefox\\firefox.exe',
        'C:\\Program Files (x86)\\Mozilla Firefox\\firefox.exe'
    ];
    
    for (const p of possiblePaths) {
        if (fs.existsSync(p)) {
            return p;
        }
    }
    return null;
}

// 查找 Firefox profile
function findFirefoxProfile() {
    let profilesDir;
    
    if (process.platform === 'darwin') {
        profilesDir = path.join(os.homedir(), 'Library/Application Support/Firefox/Profiles');
    } else if (process.platform === 'linux') {
        profilesDir = path.join(os.homedir(), '.mozilla/firefox');
    } else if (process.platform === 'win32') {
        profilesDir = path.join(os.homedir(), 'AppData/Roaming/Mozilla/Firefox/Profiles');
    }
    
    if (!profilesDir || !fs.existsSync(profilesDir)) {
        return null;
    }
    
    const profiles = fs.readdirSync(profilesDir);
    const defaultProfile = profiles.find(p => p.includes('default') || p.includes('release'));
    
    if (defaultProfile) {
        return path.join(profilesDir, defaultProfile);
    }
    
    return profiles.length > 0 ? path.join(profilesDir, profiles[0]) : null;
}

async function findZoomableImages(pageUrl, options = {}) {
    const {
        timeout = 120000,
        wait = 30000,
        verbose = true,
        useProfile = true,
        headless = true
    } = options;

    const foundUrls = new Set();

    if (verbose) {
        console.log(`🔍 正在分析页面: ${pageUrl}\n`);
    }

    // 查找 Firefox
    const firefoxBinary = findFirefoxBinary();
    if (!firefoxBinary) {
        throw new Error('未找到 Firefox 浏览器，请先安装 Firefox');
    }

    if (verbose) {
        console.log(`🦊 Firefox 路径: ${firefoxBinary}`);
        console.log(`🎭 模式: ${headless ? '无头' : '有头'}\n`);
    }

    // 配置 Firefox 选项
    const firefoxOptions = new firefox.Options();
    firefoxOptions.setBinary(firefoxBinary);
    
    // 设置无头模式
    if (headless) {
        firefoxOptions.addArguments('-headless');
    }
    
    // 使用用户配置文件
    if (useProfile) {
        const profilePath = findFirefoxProfile();
        if (profilePath) {
            if (verbose) {
                console.log(`📂 使用 Firefox 配置文件: ${profilePath}`);
                console.log(`💡 这将使用你的登录状态、cookies 和扩展\n`);
            }
            firefoxOptions.setProfile(profilePath);
        } else {
            if (verbose) {
                console.log(`⚠️  未找到 Firefox 配置文件，使用新配置\n`);
            }
        }
    }

    if (verbose) {
        console.log(`🚀 正在启动 Firefox...\n`);
    }

    // 创建 driver
    const driver = await new Builder()
        .forBrowser('firefox')
        .setFirefoxOptions(firefoxOptions)
        .build();

    try {
        if (verbose) {
            console.log('📄 正在加载页面...\n');
        }

        await driver.get(pageUrl);

        // 等待页面加载
        await driver.sleep(5000);

        // 检测 Cloudflare
        const pageSource = await driver.getPageSource();
        const hasCloudflare = pageSource.includes('Just a moment') ||
                             pageSource.includes('Checking your browser');

        if (hasCloudflare) {
            console.log('\n🚨 检测到 Cloudflare 人机验证！');
            if (headless) {
                console.log('⚠️  无头模式无法完成人机验证');
                console.log('💡 建议使用有头模式: node dezoomify-finder-selenium.js\n');
            } else {
                console.log('👉 请在打开的浏览器窗口中：');
                console.log('   1. 完成人机验证');
                console.log('   2. 等待页面完全加载');
                console.log('   3. 如果有图像查看器，请点击打开\n');
                console.log('⏳ 脚本将等待 90 秒...\n');

                await driver.sleep(90000);
            }
        } else {
            await driver.sleep(wait);
        }

        // 获取所有网络请求（通过 performance API）
        const performanceEntries = await driver.executeScript(`
            return performance.getEntriesByType('resource').map(e => e.name);
        `);

        const iiifBases = new Set();

        for (const url of performanceEntries) {
            const processedUrl = processUrl(url);
            if (isZoomableImage(processedUrl)) {
                // 如果是 IIIF 图像瓦片，提取基础 URL
                const iiifBase = extractIIIFBase(processedUrl);
                if (iiifBase) {
                    iiifBases.add(iiifBase);
                    if (verbose && !foundUrls.has(iiifBase)) {
                        console.log(`✅ 找到 IIIF 图像: ${iiifBase}`);
                    }
                    foundUrls.add(iiifBase);
                } else {
                    foundUrls.add(processedUrl);
                    if (verbose) {
                        console.log(`✅ 找到可缩放图像: ${processedUrl}`);
                    }
                }
            }
        }

    } finally {
        await driver.quit();
    }

    const uniqueUrls = deduplicateUrls(Array.from(foundUrls));

    if (verbose) {
        console.log(`\n${'='.repeat(60)}`);
        console.log(`📊 总共找到 ${uniqueUrls.length} 个可缩放图像 URL\n`);

        if (uniqueUrls.length > 0) {
            console.log('🎯 可用于 dezoomify-rs 的 URL:\n');
            uniqueUrls.forEach((url, index) => {
                console.log(`[${index + 1}] ${url}`);
            });
            console.log(`\n💡 使用方法:`);
            console.log(`   dezoomify-rs "${uniqueUrls[0]}" output.jpg`);
        } else {
            console.log('❌ 未找到可缩放图像 URL');
            console.log('💡 提示: 页面可能需要手动交互才能加载图像');
            if (headless) {
                console.log('💡 尝试使用有头模式: node dezoomify-finder-selenium.js');
            }
        }
        console.log('='.repeat(60) + '\n');
    }

    return uniqueUrls;
}

// CLI
if (require.main === module) {
    const args = process.argv.slice(2);

    // 解析参数
    let url = null;
    let headless = true;
    let wait = 30000;

    for (let i = 0; i < args.length; i++) {
        if (args[i].startsWith('--headless=')) {
            headless = args[i].split('=')[1] !== 'false';
        } else if (args[i].startsWith('--wait=')) {
            wait = parseInt(args[i].split('=')[1]);
        } else if (!args[i].startsWith('--')) {
            url = args[i];
        }
    }

    if (!url) {
        console.log('用法: node dezoomify-finder-headless.js <URL> [选项]');
        console.log('\n选项:');
        console.log('  --headless=true|false  是否使用无头模式（默认: true）');
        console.log('  --wait=<毫秒>          等待时间（默认: 30000）');
        console.log('\n示例:');
        console.log('  node dezoomify-finder-headless.js "https://example.com"');
        console.log('  node dezoomify-finder-headless.js "https://example.com" --headless=false');
        console.log('  node dezoomify-finder-headless.js "https://example.com" --wait=60000');
        process.exit(1);
    }

    findZoomableImages(url, { headless, wait })
        .then(() => process.exit(0))
        .catch(error => {
            console.error(`\n❌ 错误: ${error.message}`);
            process.exit(1);
        });
}

module.exports = { findZoomableImages };


