import ElementPlus from 'element-plus'
import { createApp } from 'vue'
import App from './App.vue'
import { router } from './router'
import 'element-plus/dist/index.css'
import './style.css'
import '@dbase-core/ui/style.css'

createApp(App).use(router).use(ElementPlus).mount('#app')
