import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: 'AIzaSyC4kc0RaxNIrimzYOLy34YRAVskUIb3PWQ',
  authDomain: 'fit5032-task7.firebaseapp.com',
  projectId: 'fit5032-task7',
  storageBucket: 'fit5032-task7.firebasestorage.app',
  messagingSenderId: '502952416031',
  appId: '1:502952416031:web:c01451497225f2169ad62a'
}

export const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(app)
export const db = getFirestore(app)

export default db
