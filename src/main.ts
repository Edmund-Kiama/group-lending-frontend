import './assets/main.css'
import 'primeicons/primeicons.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import router from './router'
import App from './App.vue'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { useThemeStore } from './stores/theme.store'

const queryClient = new QueryClient()
const app = createApp(App)

app.use(VueQueryPlugin, { queryClient })
app.use(createPinia())
app.use(router)

// Initialize theme from user preferences
const themeStore = useThemeStore()
themeStore.loadFromUser()

app.mount('#app')
