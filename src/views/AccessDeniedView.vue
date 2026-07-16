<template>
  <section class="py-4 text-center">
    <h1 class="h3">Access Denied</h1>
    <p>The username or password is invalid.</p>
    <div class="d-flex justify-content-center gap-2">
      <router-link to="/login" class="btn btn-primary">Back to Login</router-link>
      <router-link to="/" class="btn btn-outline-secondary">Back to Home</router-link>
    </div>
  </section>
</template>
