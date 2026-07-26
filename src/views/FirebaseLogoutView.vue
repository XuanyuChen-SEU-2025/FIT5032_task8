<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

import { signOut } from 'firebase/auth'

import { auth } from '../firebase/init'
const router = useRouter()

const handleLogout = async () => {
  try {
    await signOut(auth)
    console.log('Firebase Sign Out Successful!')
    console.log(auth.currentUser) // should log null
    router.push('/FireLogin')
  } catch (error) {
    console.log(error.code)
  }
}

// Sign the user out as soon as the page is entered.
onMounted(handleLogout)
</script>

<template>
  <section class="py-4">
    <div class="row justify-content-center">
      <div class="col-md-6 text-center">
        <h1 class="h3 mb-3">Firebase Logout</h1>
        <p>Signing you out&hellip;</p>
        <button type="button" class="btn btn-primary" @click="handleLogout">Logout</button>
      </div>
    </div>
  </section>
</template>
