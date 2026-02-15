import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import path from 'path';

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
      'cesium': path.resolve(__dirname, 'node_modules/cesium/Build/Cesium'),
      'lodash': path.resolve(__dirname, 'node_modules/lodash-es') // 解决 lodash 模块化问题
    }
  },
  define: {
    global: 'window',
    CESIUM_BASE_URL: JSON.stringify('/node_modules/cesium/Build/Cesium/'),
    // 禁用 Cesium Ion 默认 Token，阻止加载官方服务
    CESIUM_ION_TOKEN: JSON.stringify('')
  },
  server: {
    cors: true,
    host: '0.0.0.0',
    port: 3000,
    open: true,
    fs: {
      allow: [path.resolve(__dirname), path.resolve(__dirname, 'node_modules')]
    },
    // 代理高德影像，彻底解决跨域（可选，增强稳定性）
    proxy: {
      '/amap-tile': {
        target: 'https://webst01.is.autonavi.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/amap-tile/, '/appmaptile')
      }
    }
  },
  build: {
    chunkSizeWarningLimit: 2000
  }
});