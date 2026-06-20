<template>
  <section>
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 mb-1">Categories</h1>
        <p class="text-secondary mb-0">Manage product category records.</p>
      </div>
      <RouterLink class="btn btn-primary" to="/categories/create">Create Category</RouterLink>
    </div>

    <AlertMessage :message="notice" @close="notice = ''" />

    <div class="card">
      <div class="card-body">
        <LoadingSpinner v-if="loading" />
        <template v-else>
          <div v-if="categories.length === 0" class="empty-state">No categories found.</div>
          <div v-else class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Products</th>
                  <th class="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="category in categories" :key="category.id">
                  <td class="fw-semibold">{{ category.name }}</td>
                  <td>{{ category.description || '-' }}</td>
                  <td>{{ category.products_count ?? 0 }}</td>
                  <td class="text-end">
                    <RouterLink class="btn btn-sm btn-outline-primary me-2" :to="`/categories/${category.id}/edit`">
                      Edit
                    </RouterLink>
                    <button class="btn btn-sm btn-outline-danger" type="button" @click="removeCategory(category.id)">
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-3">
            <PaginationControls :meta="meta" @change-page="fetchCategories" />
          </div>
        </template>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import AlertMessage from '@/components/AlertMessage.vue'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
import PaginationControls from '@/components/PaginationControls.vue'
import { getCategories, deleteCategory } from '@/api/categories'

const categories = ref([])
const meta    = ref(null)
const loading = ref(false)
const notice  = ref('')

const fetchCategories = async (page = 1) => {
  loading.value = true
  try {
    const { data } = await getCategories({ page })        // GET /api/categories?page=1
    categories.value = data.data.data
    meta.value       = data.data.meta
  } catch {
    notice.value = 'Failed to load categories.'
  } finally {
    loading.value = false
  }
}

const removeCategory = async (id) => {
  if (!confirm('Delete this category? Related products will also be deleted.')) return

  try {
    await deleteCategory(id)                              // DELETE /api/categories/:id
    notice.value = 'Category deleted successfully.'
    await fetchCategories(meta.value?.current_page || 1)
  } catch {
    notice.value = 'Failed to delete category.'
  }
}

onMounted(() => fetchCategories())
</script>