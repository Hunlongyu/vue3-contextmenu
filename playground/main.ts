import { createApp } from 'vue'
import plugin from '../src'
import '../src/style.css'
import './desktop.css'
import App from './App.vue'
createApp(App).use(plugin).mount('#app')
