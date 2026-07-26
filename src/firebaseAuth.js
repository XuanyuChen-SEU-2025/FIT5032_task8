import { ref, computed } from 'vue'
import { onAuthStateChanged } from 'firebase/auth'

import { auth } from './firebase/init'

// Frontend email -> role mapping.
// Demo only: roles are hard-coded on the client and are NOT secure.
// Firebase Authentication still verifies the email/password; the role is
// derived from the authenticated user's email. Unknown emails => 'member'.
const roleByEmail = {
  'admin@fit5032.com': 'admin',
  'member@fit5032.com': 'member'
}
const DEFAULT_ROLE = 'member'

// App-wide reactive Firebase auth state.
export const firebaseUser = ref(null)
export const userRole = ref(null)
export const isFirebaseAuthenticated = ref(false)

export const roleForEmail = (email) => {
  if (!email) return null
  return roleByEmail[email.toLowerCase()] ?? DEFAULT_ROLE
}

// "admin" -> "Admin", "member" -> "Member"
export const roleLabel = computed(() =>
  userRole.value ? userRole.value.charAt(0).toUpperCase() + userRole.value.slice(1) : ''
)

export const isAdmin = computed(() => userRole.value === 'admin')

let unsubscribeAuthListener = null

export const initFirebaseAuthListener = () => {
  if (unsubscribeAuthListener) return unsubscribeAuthListener

  unsubscribeAuthListener = onAuthStateChanged(auth, (user) => {
    firebaseUser.value = user
    isFirebaseAuthenticated.value = !!user
    userRole.value = user ? roleForEmail(user.email) : null
  })

  return unsubscribeAuthListener
}
