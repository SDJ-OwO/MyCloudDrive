// import './assets/main.css'
import '@mdi/font/css/materialdesignicons.css'  // Material Design Icons

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import vuetify from './plugins/vuetify'  // 引入剛剛建立的 Vuetify
// import 'vuetify/styles' // 全域樣式


const app = createApp(App)

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')
