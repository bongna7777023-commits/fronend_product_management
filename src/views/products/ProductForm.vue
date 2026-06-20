<template>
  <section>
    <div class="d-flex align-items-center justify-content-between gap-3 mb-4">
      <div>
        <h1 class="h3 mb-1">{{ isEditing ? "Edit Product" : "Create Product" }}</h1>
        <p class="text-secondary mb-0">Category, name, price, and stock are required.</p>
      </div>
      <RouterLink class="btn btn-outline-secondary" to="/products">Back</RouterLink>
    </div>

    <AlertMessage :message="notice" @close="notice = ''" />

    <div class="card">
      <div class="card-body">
        <LoadingSpinner v-if="loading" />
        <form v-else @submit.prevent="submit">
          <div class="row g-3">
            <div class="col-12 col-md-6">
              <label class="form-label" for="category_id">Category</label>
              <select
                id="category_id"
                v-model="form.category_id"
                class="form-select"
                :class="{ 'is-invalid': errors.category_id }"
              >
                <option value="">Select category</option>
                <option v-for="category in categories" :key="category.id" :value="category.id">
                  {{ category.name }}
                </option>
              </select>
              <div v-if="errors.category_id" class="invalid-feedback">{{ errors.category_id[0] }}</div>
            </div>

            <div class="col-12 col-md-6">
              <label class="form-label" for="name">Name</label>
              <input id="name" v-model="form.name" class="form-control" :class="{ 'is-invalid': errors.name }" />
              <div v-if="errors.name" class="invalid-feedback">{{ errors.name[0] }}</div>
            </div>

            <div class="col-12 col-md-6">
              <label class="form-label" for="price">Price</label>
              <input
                id="price"
                v-model="form.price"
                class="form-control"
                min="0"
                step="0.01"
                type="number"
                :class="{ 'is-invalid': errors.price }"
              />
              <div v-if="errors.price" class="invalid-feedback">{{ errors.price[0] }}</div>
            </div>

            <div class="col-12 col-md-6">
              <label class="form-label" for="stock">Stock</label>
              <input
                id="stock"
                v-model="form.stock"
                class="form-control"
                min="0"
                step="1"
                type="number"
                :class="{ 'is-invalid': errors.stock }"
              />
              <div v-if="errors.stock" class="invalid-feedback">{{ errors.stock[0] }}</div>
            </div>

            <div class="col-12">
              <label class="form-label" for="description">Description</label>
              <textarea id="description" v-model="form.description" class="form-control" rows="4"></textarea>
            </div>
          </div>

          <button class="btn btn-primary mt-4" type="submit" :disabled="saving">
            <span v-if="saving" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
            Save Product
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
import { getCategories } from '@/api/categories'
import { getProduct, createProduct, updateProduct } from '@/api/products'

const route     = useRoute()
const router    = useRouter()
const isEditing = computed(() => Boolean(route.params.id))

const categories = ref([])
const form = reactive({
  category_id: '',
  name: '',
  description: '',
  price: '',
  stock: '',
})
const errors  = ref({})
const loading = ref(false)
const saving  = ref(false)
const notice  = ref('')

const fetchCategories = async () => {
  const { data } = await getCategories({ per_page: 100 })  // GET /api/categories?per_page=100
  categories.value = data.data.data
}

const fetchProduct = async () => {
  if (!isEditing.value) return

  const { data } = await getProduct(route.params.id)        // GET /api/products/:id
  const product  = data.data
  Object.assign(form, {
    category_id: product.category_id,
    name:        product.name,
    description: product.description || '',
    price:       product.price,
    stock:       product.stock,
  })
}

const load = async () => {
  loading.value = true
  try {
    await Promise.all([fetchCategories(), fetchProduct()])
  } catch {
    notice.value = 'Failed to load data.'
  } finally {
    loading.value = false
  }
}

const submit = async () => {
  saving.value = true
  errors.value = {}

  const payload = {
    ...form,
    price: Number(form.price),
    stock: Number(form.stock),
  }

  try {
    if (isEditing.value) {
      await updateProduct(route.params.id, payload)         // PUT /api/products/:id
      notice.value = 'Product updated successfully.'
    } else {
      await createProduct(payload)                          // POST /api/products
      notice.value = 'Product created successfully.'
      Object.assign(form, { category_id: '', name: '', description: '', price: '', stock: '' })
    }
    setTimeout(() => router.push('/products'), 600)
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

onMounted(load)
</script>