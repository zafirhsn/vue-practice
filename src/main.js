import { createApp } from 'vue'
import App from './App.vue'

let vm = createApp(App).mount('#app')

console.log(vm.$data);
