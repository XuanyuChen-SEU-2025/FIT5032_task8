<script setup>
import { firebaseUser, userRole, roleLabel, isAdmin } from '../firebaseAuth'
</script>

<template>
  <section class="py-4">
    <div class="row justify-content-center">
      <div class="col-md-8">
        <h1 class="h3 mb-3">Firebase Dashboard</h1>

        <div v-if="userRole" class="alert alert-info">
          Current role: <strong>{{ roleLabel }}</strong>
          <div v-if="firebaseUser" class="text-small mt-1">
            Signed in as {{ firebaseUser.email }}
          </div>
        </div>
        <div v-else class="alert alert-warning">
          You are not signed in with Firebase.
        </div>

        <!-- Admin-only: Admin Dashboard + Manage Users -->
        <div v-if="isAdmin" class="card mb-3 border-primary">
          <div class="card-body">
            <h2 class="h5 card-title">Admin Dashboard</h2>
            <p class="card-text">
              You have administrator privileges. You can manage members and view
              all member content below.
            </p>
            <button type="button" class="btn btn-primary">Manage Users</button>
          </div>
        </div>

        <!-- Member Area: visible to every signed-in role (admin can see it too) -->
        <div v-if="userRole" class="card">
          <div class="card-body">
            <h2 class="h5 card-title">Member Area</h2>
            <p class="card-text">
              Welcome to the member area. This content is available to all
              authenticated members.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
