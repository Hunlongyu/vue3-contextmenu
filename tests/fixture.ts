import { createApp, h } from 'vue'
import plugin from '../src'
import '../src/style.css'
import Fixture from './Fixture.vue'
createApp({ render: () => h(Fixture) })
  .use(plugin)
  .mount('#app')
