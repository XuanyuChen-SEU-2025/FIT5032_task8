<script setup>
import { ref } from 'vue'
import { addDoc, collection } from 'firebase/firestore'

import { db } from '../firebase/init'

const isbn = ref('')
const name = ref('')
const isSaving = ref(false)
const statusMessage = ref('')
const statusType = ref('')

const addBook = async () => {
  const numericIsbn = Number(isbn.value)
  const trimmedName = name.value.trim()

  if (isbn.value === '' || !Number.isFinite(numericIsbn) || !trimmedName) {
    statusType.value = 'danger'
    statusMessage.value = 'Enter a valid ISBN and a non-empty book name.'
    return
  }

  isSaving.value = true
  statusType.value = 'info'
  statusMessage.value = 'Adding book...'

  try {
    await addDoc(collection(db, 'books'), {
      isbn: numericIsbn,
      name: trimmedName
    })

    isbn.value = ''
    name.value = ''
    statusType.value = 'success'
    statusMessage.value = 'Book added successfully.'
  } catch (error) {
    statusType.value = 'danger'
    statusMessage.value = `Unable to add book: ${error.message}`
  } finally {
    isSaving.value = false
  }
}
</script>

<template>
  <section class="py-4">
    <div class="row justify-content-center">
      <div class="col-lg-8">
        <h1 class="mb-4">Add Book</h1>

        <div class="card shadow-sm">
          <div class="card-body p-4">
            <h2 class="h4 mb-3">Add Book Form</h2>

            <form @submit.prevent="addBook">
              <div class="mb-3">
                <label for="book-isbn" class="form-label">ISBN</label>
                <input
                  id="book-isbn"
                  v-model="isbn"
                  type="number"
                  class="form-control"
                  required
                />
              </div>

              <div class="mb-3">
                <label for="book-name" class="form-label">Book Name</label>
                <input
                  id="book-name"
                  v-model="name"
                  type="text"
                  class="form-control"
                  required
                />
              </div>

              <button type="submit" class="btn btn-primary" :disabled="isSaving">
                {{ isSaving ? 'Adding...' : 'Add Book' }}
              </button>
            </form>

            <div
              v-if="statusMessage"
              class="alert mt-3 mb-0"
              :class="`alert-${statusType}`"
              role="status"
              aria-live="polite"
            >
              {{ statusMessage }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
