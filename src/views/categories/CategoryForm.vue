<template>
  <section>
    <div class="d-flex align-items-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 mb-1">{{ isEditing ? "Edit Category" : "Create Category" }}</h1>
        <p class="text-secondary mb-0">Category name is required.</p>
      </div>
      <RouterLink class="btn btn-outline-secondary" to="/categories">Back</RouterLink>
    </div>

    <AlertMessage :message="notice" @close="notice = ''" />

    <div class="card">
      <div class="card-body">
        <LoadingSpinner v-if="loading" />
        <form v-else @submit.prevent="submit">
          <div class="mb-3">
            <label class="form-label" for="name">Name</label>
            <input id="name" v-model="form.name" class="form-control" :class="{ 'is-invalid': errors.name }" />
            <div v-if="errors.name" class="invalid-feedback">{{ errors.name[0] }}</div>
          </div>

          <div class="mb-3">
            <label class="form-label" for="description">Description</label>
            <textarea id="description" v-model="form.description" class="form-control" rows="4"></textarea>
          </div>

          <button class="btn btn-primary" type="submit" :disabled="saving">
            <span v-if="saving" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            Save Category
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import AlertMessage from '@/components/AlertMessage.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import { getCategory, createCategory, updateCategory } from '@/api/categories'

const route     = useRoute()
const router    = useRouter()
const isEditing = computed(() => Boolean(route.params.id))

const form = reactive({ name: '', description: '' })
const errors  = ref({})
const loading = ref(false)
const saving  = ref(false)
const notice  = ref('')

const fetchCategory = async () => {
  if (!isEditing.value) return

  loading.value = true
  try {
    const { data } = await getCategory(route.params.id)  // GET /api/categories/:id
    Object.assign(form, data.data)
  } catch {
    notice.value = 'Failed to load category.'
  } finally {
    loading.value = false
  }
}

const submit = async () => {
  saving.value = true
  errors.value = {}

  try {
    if (isEditing.value) {
      await updateCategory(route.params.id, form)         // PUT /api/categories/:id
      notice.value = 'Category updated successfully.'
    } else {
      await createCategory(form)                          // POST /api/categories
      notice.value = 'Category created successfully.'
      Object.assign(form, { name: '', description: '' })
    }
    setTimeout(() => router.push('/categories'), 600)
  } catch (error) {
    if (error.response?.status === 422) {
      errors.value = error.response.data.errors ?? {}
    } else {
      notice.value = 'Something went wrong. Please try again.'
    }
  } finally {
    saving.value = false
  }
}

onMounted(fetchCategory)
</script>