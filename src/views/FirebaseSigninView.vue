<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { signInWithEmailAndPassword } from 'firebase/auth'

import { auth } from '../firebase/init'
import { roleForEmail } from '../firebaseAuth'

const router = useRouter()

const email = ref('')
const password = ref('')

const signin = () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {
      console.log('Firebase Sign In Successful!')
      console.log(userCredential.user)
      console.log(auth.currentUser)
      // Derive role from the authenticated user's email (frontend mapping).
      const role = roleForEmail(userCredential.user.email)
      console.log('Current role:', role)
      router.push('/FireDashboard')
    })
    .catch((error) => {
      console.log(error.code)
    })
}
</script>

<template>
  <section class="py-4">
    <div class="row justify-content-center">
      <div class="col-md-6">
        <h1 class="h3 mb-3">Firebase Sign In</h1>
        <form @submit.prevent="signin">
          <div class="mb-3">
            <label for="signin-email" class="form-label">Email</label>
            <input id="signin-email" v-model="email" type="email" class="form-control" />
          </div>
          <div class="mb-3">
            <label for="signin-password" class="form-label">Password</label>
            <input id="signin-password" v-model="password" type="password" class="form-control" />
          </div>
          <button type="submit" class="btn btn-primary">Sign in</button>
        </form>
      </div>
    </div>
  </section>
</template>
