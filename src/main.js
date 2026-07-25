// import './assets/main.css'
// import '@/assets/style.css'
import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

import PrimeVue from 'primevue/config'
import Aura from '@primevue/themes/aura'
// import DataTable from 'primevue/datatable'
// import Column from 'primevue/Column'

import { initializeApp } from 'firebase/app'
import { initFirebaseAuthListener } from './firebaseAuth'

// Firebase Web App config from Firebase Console -> Project settings -> Your apps.
const firebaseConfig = {
  apiKey: 'AIzaSyC4kc0RaxNIrimzYOLy34YRAVskUIb3PWQ',
  authDomain: 'fit5032-task7.firebaseapp.com',
  projectId: 'fit5032-task7',
  storageBucket: 'fit5032-task7.firebasestorage.app',
  messagingSenderId: '502952416031',
  appId: '1:502952416031:web:c01451497225f2169ad62a'
}

initializeApp(firebaseConfig)

// Start listening for Firebase auth state changes (keeps role/state reactive).
initFirebaseAuthListener()

const app = createApp(App)
app.use(PrimeVue, { theme: { preset: Aura } })
app.use(router)

// app.component('DataTable', DataTable)
// app.component('Column', Column)

app.mount('#app')
