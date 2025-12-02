# uni-app-template

一个基于 uni-app 3.x 的现代化跨平台应用开发模板，集成了 Vue 3、UnoCSS、wot-design-uni 等前沿技术栈。

## 📋 项目简介

本项目是一个开箱即用的 uni-app 开发模板，支持一次编写，多端发布。包括 H5、小程序（微信、支付宝、百度等）、App 等多个平台。

## ✨ 特性

- 🚀 **Vue 3 + Composition API**: 使用最新的 Vue 3 语法和组合式 API
- 🎨 **UnoCSS**: 原子化 CSS 引擎，提供高效的样式解决方案
- 🧩 **wot-design-uni**: 高质量的 uni-app 组件库
- 🔧 **Vite**: 极速的前端构建工具
- 📱 **多端支持**: 支持几乎所有主流平台
- 🛠️ **ESLint**: 代码质量保障

## 🏗️ 技术栈

### 核心框架
- **uni-app**: 3.0.0-4080520251106001
- **Vue**: 3.4.21
- **vue-i18n**: 9.1.9

### 构建工具
- **Vite**: 5.2.8
- **@uni-helper/unh**: 0.2.5 (uni-app CLI 增强工具)

### 样式方案
- **UnoCSS**: 66.0.0 (原子化 CSS)
- **Sass**: 1.78.0
- **@uni-helper/unocss-preset-uni**: 0.2.11 (uni-app 专用 UnoCSS 预设)

### UI 组件库
- **wot-design-uni**: 1.13.0

### 开发工具
- **ESLint**: 9.39.1
- **@uni-helper/vite-plugin-uni-components**: 0.2.3 (组件自动导入)

## 📱 支持平台

- **H5**: Web 网页版
- **App**: iOS & Android 原生应用
- **微信小程序**
- **支付宝小程序**
- **百度小程序**
- **抖音小程序**
- **QQ 小程序**
- **快手小程序**
- **京东小程序**
- **飞书小程序**
- **小红书小程序**
- **快应用**
- **鸿蒙**

## 🚀 快速开始

### 环境要求

- **Node.js**: >= 18.0.0（推荐使用18）

### 安装依赖

```bash
npm run install
```

### 开发调试

```bash
# 启动 H5 开发服务器 (默认平台)
npm run dev

# 指定平台
npm run dev:h5          # H5
npm run dev:mp-weixin   # 微信小程序
npm run dev:app         # App
```

### 构建发布

```bash
# 构建所有平台
npm run build

# 构建指定平台
npm run build:h5        # H5
npm run build:mp-weixin # 微信小程序
npm run build:app       # App
```

### 代码检查

```bash
# 代码检查
npm run lint

# 自动修复
npm run lint:fix
```

### 项目信息

```bash
npm run about
```

## 📁 项目结构

```
uni-app-template/
├── src/                     # 源代码目录
│   ├── pages/              # 页面文件
│   │   ├── index/          # 首页
│   │   └── login/          # 登录页
│   ├── static/             # 静态资源
│   │   └── logo.png        # Logo 图片
│   ├── App.vue             # 应用入口组件
│   ├── main.js             # 应用入口文件
│   ├── pages.json          # 页面配置
│   └── manifest.json       # 应用配置
├── eslint.config.js        # ESLint 配置
├── unh.config.js          # UNH 配置
├── uno.config.js          # UnoCSS 配置
├── vite.config.js         # Vite 配置
├── package.json           # 项目配置
└── README.md              # 项目文档
```

## ⚙️ 配置说明

### UNH 配置 (`unh.config.js`)

- 默认平台: H5
- 平台别名: h5 -> [w, h] (快捷命令)

### UnoCSS 配置 (`uno.config.js`)

- 使用 `@uni-helper/unocss-preset-uni` 预设
- 集成图标预设
- 支持指令和变体转换器

### Vite 配置 (`vite.config.js`)

- 路径别名: `@` -> `./src`
- 组件自动导入 (wot-design-uni)
- UnoCSS 插件集成

## 🎨 开发指南

### 样式开发

项目使用 UnoCSS 作为主要样式方案，同时兼容 SCSS：

```vue
<template>
  <view class="flex items-center justify-center">
    <text class="text-lg text-blue-500">Hello uni-app</text>
  </view>
</template>

<style scoped lang="scss">
// 仍然支持 SCSS
.content {
  .title {
    font-size: 36rpx;
  }
}
</style>
```

### 组件使用

wot-design-uni 组件会自动导入，直接使用即可：

```vue
<template>
  <wd-button type="primary" @click="handleClick">
    点击按钮
  </wd-button>
</template>
```

### 路由跳转

```javascript
// 页面跳转
uni.navigateTo({
  url: '/pages/login/index'
})

// Tab 切换
uni.switchTab({
  url: '/pages/index/index'
})
```

## 🔧 自定义配置

### 添加新页面

1. 在 `src/pages/` 下创建页面文件
2. 在 `src/pages.json` 中配置页面路由

### 修改应用信息

编辑 `src/manifest.json` 文件：

```json
{
  "name": "你的应用名称",
  "appid": "你的应用ID",
  "description": "应用描述",
  "versionName": "1.0.0"
}
```

### 自定义 UnoCSS

在 `uno.config.js` 中添加自定义预设和规则：

```javascript
export default defineConfig({
  // 自定义规则
  rules: [
    ['custom-btn', { 'padding': '10px 20px', 'border-radius': '4px' }]
  ]
})
```

## 📚 相关链接

- [uni-app 官方文档](https://uniapp.dcloud.io/)
- [Vue 3 文档](https://cn.vuejs.org/)
- [UnoCSS 文档](https://unocss.dev/)
- [wot-design-uni 文档](https://wot-design-uni.netlify.app/)
- [@uni-helper 文档](https://uni-helper.js.org/)
- [Vite 文档](https://cn.vitejs.dev/)

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request 来完善这个模板项目！

## 📄 开源协议

[MIT](LICENSE)

---

**Nodejs使用18**
