const fs = require('fs-extra');
const path = require('path');

/**
 * 申论实战通典 — 独立章节书页面
 *
 * 通典是一个自带样式与脚本的完整 HTML 应用，不能被 default.ejs 布局包裹，
 * 因此不走 pages() 渲染，而是在 afterBuild 时原样复制到 dist/shenlun/index.html。
 */
module.exports = {
  name: 'shenlun',

  // 插件系统要求存在 pages()；本插件页面由 afterBuild 原样输出
  pages() {
    return [];
  },

  async afterBuild(outputDir) {
    const src = path.join(__dirname, 'shenlun-assets', 'index.html');
    const dest = path.resolve(outputDir, 'shenlun', 'index.html');
    await fs.ensureDir(path.dirname(dest));
    await fs.copy(src, dest);
    console.log(`[shenlun] 已输出申论实战通典: ${dest}`);
  },

  navigation() {
    return [{ title: '申论通典', url: '/shenlun/' }];
  }
};
