<script setup>
import { onMounted, ref } from 'vue'
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  updateDoc,
  where
} from 'firebase/firestore'

import { db } from '../firebase/init'
import { withFirestoreTimeout } from '../firebase/firestoreTimeout'

const books = ref([])
const isLoading = ref(false)
const queryError = ref('')
const actionMessage = ref('')
const actionType = ref('')
const editingBookId = ref(null)
const editIsbn = ref('')
const editName = ref('')
const savingBookId = ref(null)
const deletingBookId = ref(null)

const errorMessage = (prefix, error) => {
  const details = error?.message || error?.code || 'Unknown Firestore error'
  return `${prefix}: ${details}`
}

const loadBooks = async () => {
  isLoading.value = true
  queryError.value = ''

  try {
    const booksQuery = query(
      collection(db, 'books'),
      where('isbn', '>', 1000),
      orderBy('isbn', 'asc'),
      limit(5)
    )
    const snapshot = await withFirestoreTimeout(getDocs(booksQuery), 'Loading books')

    books.value = snapshot.docs.map((document) => ({
      id: document.id,
      ...document.data()
    }))
  } catch (error) {
    books.value = []
    queryError.value = errorMessage('Unable to load books', error)
  } finally {
    isLoading.value = false
  }
}

const shortDocumentId = (id) => (id.length > 12 ? `${id.slice(0, 12)}...` : id)

const startEdit = (book) => {
  editingBookId.value = book.id
  editIsbn.value = book.isbn
  editName.value = book.name
  actionMessage.value = ''
}

const cancelEdit = () => {
  editingBookId.value = null
  editIsbn.value = ''
  editName.value = ''
}

const saveBook = async (book) => {
  const numericIsbn = Number(editIsbn.value)
  const trimmedName = editName.value.trim()

  if (editIsbn.value === '' || !Number.isFinite(numericIsbn) || !trimmedName) {
    actionType.value = 'danger'
    actionMessage.value = 'Enter a valid ISBN and a non-empty book name before saving.'
    return
  }

  savingBookId.value = book.id
  actionMessage.value = ''

  try {
    await withFirestoreTimeout(
      updateDoc(doc(db, 'books', book.id), {
        isbn: numericIsbn,
        name: trimmedName
      }),
      'Updating the book'
    )

    cancelEdit()
    actionType.value = 'success'
    actionMessage.value = `Updated "${trimmedName}" successfully.`
    await loadBooks()
  } catch (error) {
    actionType.value = 'danger'
    actionMessage.value = errorMessage('Unable to update book', error)
  } finally {
    savingBookId.value = null
  }
}

const deleteBook = async (book) => {
  if (!window.confirm(`Delete "${book.name}"?`)) return

  deletingBookId.value = book.id
  actionMessage.value = ''

  try {
    await withFirestoreTimeout(
      deleteDoc(doc(db, 'books', book.id)),
      'Deleting the book'
    )
    actionType.value = 'success'
    actionMessage.value = `Deleted "${book.name}" successfully.`
    await loadBooks()
  } catch (error) {
    actionType.value = 'danger'
    actionMessage.value = errorMessage('Unable to delete book', error)
  } finally {
    deletingBookId.value = null
  }
}

onMounted(loadBooks)

defineExpose({
  loadBooks
})
</script>

<template>
  <section class="mt-4" aria-labelledby="book-list-heading">
    <div class="card shadow-sm">
      <div class="card-body p-4">
        <h2 id="book-list-heading" class="h4 mb-2">Books with ISBN &gt; 1000</h2>
        <p class="text-muted mb-3">
          ISBN greater than 1000, ordered ascending, limited to 5 results.
        </p>

        <p v-if="isLoading" role="status" aria-live="polite">Loading books...</p>

        <div
          v-if="queryError"
          class="alert alert-danger"
          role="status"
          aria-live="polite"
        >
          {{ queryError }}
        </div>

        <div
          v-if="actionMessage"
          class="alert"
          :class="`alert-${actionType}`"
          role="status"
          aria-live="polite"
        >
          {{ actionMessage }}
        </div>

        <p v-if="!isLoading && !queryError && books.length === 0" class="mb-0">
          No matching books found.
        </p>

        <div v-if="!isLoading && !queryError && books.length > 0" class="table-responsive">
          <table class="table table-striped align-middle mb-0">
            <thead>
              <tr>
                <th scope="col">Document ID</th>
                <th scope="col">ISBN</th>
                <th scope="col">Book Name</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="book in books" :key="book.id">
                <template v-if="editingBookId === book.id">
                  <td>
                    <span :title="book.id">{{ shortDocumentId(book.id) }}</span>
                  </td>
                  <td>
                    <label :for="`edit-isbn-${book.id}`" class="visually-hidden">
                      ISBN for {{ book.name }}
                    </label>
                    <input
                      :id="`edit-isbn-${book.id}`"
                      v-model="editIsbn"
                      type="number"
                      class="form-control"
                      required
                    />
                  </td>
                  <td>
                    <label :for="`edit-name-${book.id}`" class="visually-hidden">
                      Book name for {{ book.name }}
                    </label>
                    <input
                      :id="`edit-name-${book.id}`"
                      v-model="editName"
                      type="text"
                      class="form-control"
                      required
                    />
                  </td>
                  <td>
                    <div class="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        class="btn btn-success btn-sm"
                        :disabled="savingBookId === book.id"
                        @click="saveBook(book)"
                      >
                        {{ savingBookId === book.id ? 'Saving...' : 'Save' }}
                      </button>
                      <button
                        type="button"
                        class="btn btn-secondary btn-sm"
                        :disabled="savingBookId === book.id"
                        @click="cancelEdit"
                      >
                        Cancel
                      </button>
                    </div>
                  </td>
                </template>
                <template v-else>
                  <td>
                    <span :title="book.id">{{ shortDocumentId(book.id) }}</span>
                  </td>
                  <td>{{ book.isbn }}</td>
                  <td>{{ book.name }}</td>
                  <td>
                    <div class="d-flex flex-wrap gap-2">
                      <button
                        type="button"
                        class="btn btn-outline-primary btn-sm"
                        :disabled="deletingBookId === book.id"
                        @click="startEdit(book)"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        class="btn btn-outline-danger btn-sm"
                        :disabled="deletingBookId === book.id"
                        @click="deleteBook(book)"
                      >
                        {{ deletingBookId === book.id ? 'Deleting...' : 'Delete' }}
                      </button>
                    </div>
                  </td>
                </template>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </section>
</template>
