<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

import { createUserWithEmailAndPassword } from 'firebase/auth'

import { auth } from '../firebase/init'

const router = useRouter()

const email = ref('')
const password = ref('')

const register = () => {
  createUserWithEmailAndPassword(auth, email.value, password.value)
    .then((userCredential) => {
      console.log('Firebase Register Successful!')
      console.log(userCredential.user)
      router.push('/FireLogin')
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
        <h1 class="h3 mb-3">Firebase Register</h1>
        <form @submit.prevent="register">
          <div class="mb-3">
            <label for="register-email" class="form-label">Email</label>
            <input id="register-email" v-model="email" type="email" class="form-control" />
          </div>
          <div class="mb-3">
            <label for="register-password" class="form-label">Password</label>
            <input id="register-password" v-model="password" type="password" class="form-control" />
          </div>
          <button type="submit" class="btn btn-primary">Register</button>
        </form>
      </div>
    </div>
  </section>
</template>
