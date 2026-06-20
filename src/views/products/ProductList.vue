<template>
  <section>
    <div class="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 mb-1">Products</h1>
        <p class="text-secondary mb-0">Search, review, and maintain inventory.</p>
      </div>
      <RouterLink class="btn btn-primary" to="/products/create">Create Product</RouterLink>
    </div>

    <AlertMessage :message="notice" @close="notice = ''" />

    <div class="card mb-3">
      <div class="card-body">
        <div class="row g-2 align-items-center">
          <div class="col-12 col-md-8">
            <input
              v-model="search"
              class="form-control"
              placeholder="Search products or categories"
              type="search"
              @keyup.enter="fetchProducts(1)"
            />
          </div>
          <div class="col-12 col-md-4 d-flex gap-2">
            <button class="btn btn-outline-primary flex-fill" type="button" @click="fetchProducts(1)">Search</button>
            <button class="btn btn-outline-secondary flex-fill" type="button" @click="clearSearch">Clear</button>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-body">
        <LoadingSpinner v-if="loading" />
        <template v-else>
          <div v-if="products.length === 0" class="empty-state">No products found.</div>
          <div v-else class="table-responsive">
            <table class="table table-hover align-middle mb-0">
              <thead>
                <tr>
                  <th>Product Name</th>
                  <th>Category Name</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th class="text-end">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="product in products" :key="product.id">
                  <td class="fw-semibold">{{ product.name }}</td>
                  <td>{{ product.category?.name || '-' }}</td>
                  <td>${{ Number(product.price).toFixed(2) }}</td>
                  <td>{{ product.stock }}</td>
                  <td class="text-end">
                    <RouterLink class="btn btn-sm btn-outline-primary me-2" :to="`/products/${product.id}/edit`">
                      Edit
                    </RouterLink>
                    <button class="btn btn-sm btn-outline-danger" type="button" @click="removeProduct(product.id)">
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="mt-3">
            <PaginationControls :meta="meta" @change-page="fetchProducts" />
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
import { getProducts, deleteProduct } from '@/api/products'

const products = ref([])
const meta    = ref(null)
const loading = ref(false)
const notice  = ref('')
const search  = ref('')

const fetchProducts = async (page = 1) => {
  loading.value = true
  try {
    const { data } = await getProducts({                    // GET /api/products?page=1&search=...
      page,
      search: search.value || undefined,
    })
    products.value = data.data.data
    meta.value     = data.data.meta
  } catch {
    notice.value = 'Failed to load products.'
  } finally {
    loading.value = false
  }
}

const clearSearch = () => {
  search.value = ''
  fetchProducts(1)
}

const removeProduct = async (id) => {
  if (!confirm('Delete this product?')) return

  try {
    await deleteProduct(id)                                 // DELETE /api/products/:id
    notice.value = 'Product deleted successfully.'
    await fetchProducts(meta.value?.current_page || 1)
  } catch {
    notice.value = 'Failed to delete product.'
  }
}

onMounted(() => fetchProducts())
</script>