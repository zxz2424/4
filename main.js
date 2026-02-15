import { createApp } from 'vue'
import './style.css'
import App from './App.vue'

// 引入 VueCesium v3.0.14
import VueCesium from 'vue-cesium'
import 'vue-cesium/dist/index.css'

// 关键：先等待 Cesium 全局加载完成
setTimeout(() => {
  const app = createApp(App)
  
  // 极简注册，避免版本冲突
  app.use(VueCesium)
  
  app.mount('#app')
}, 500)