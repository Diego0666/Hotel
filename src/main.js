// src/main.js
import { createApp } from 'vue'
import { router } from './routes/routes.js'
import { Quasar, QBtn } from 'quasar'

// Importa íconos de Quasar
import '@quasar/extras/material-icons/material-icons.css'

// Importa estilos base de Quasar
import 'quasar/src/css/index.sass'

import App from './App.vue'

const myApp = createApp(App)

myApp.use(router)

myApp.use(Quasar, {
  plugins: {}, // aquí puedes agregar plugins de Quasar (como Dialog, Notify, etc.)
  components: {
    QBtn // ⬅️ AÑADIDO: registra QBtn manualmente
  }
})

myApp.mount('#app')
