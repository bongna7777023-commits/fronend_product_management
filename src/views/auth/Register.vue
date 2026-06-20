<template>
  <section class="row justify-content-center">
    <div class="col-12 col-md-8 col-lg-6">
      <div class="card">
        <div class="card-body p-4">
          <h1 class="h3 mb-1">Register</h1>
          <p class="text-secondary mb-4">Create a user account.</p>

          <AlertMessage :message="notice" @close="notice = ''" />

          <form @submit.prevent="submit">
            <div class="mb-3">
              <label class="form-label" for="name">Name</label>
              <input id="name" v-model="form.name" class="form-control" :class="{ 'is-invalid': errors.name }" />
              <div v-if="errors.name" class="invalid-feedback">{{ errors.name[0] }}</div>
            </div>

            <div class="mb-3">
              <label class="form-label" for="email">Email</label>
              <input
                id="email"
                v-model="form.email"
                class="form-control"
                :class="{ 'is-invalid': errors.email }"
                type="email"
                autocomplete="email"
              />
              <div v-if="errors.email" class="invalid-feedback">{{ errors.email[0] }}</div>
            </div>

            <div class="row g-3">
              <div class="col-12 col-md-6">
                <label class="form-label" for="password">Password</label>
                <div class="input-group password-field" :class="{ 'is-invalid': errors.password }">
                  <input
                    id="password"
                    v-model="form.password"
                    class="form-control"
                    :class="{ 'is-invalid': errors.password }"
                    :type="showPassword ? 'text' : 'password'"
                    autocomplete="new-password"
                  />
                  <button
                    class="btn btn-outline-secondary password-toggle"
                    type="button"
                    :aria-label="showPassword ? 'Hide password' : 'Show password'"
                    :aria-pressed="showPassword"
                    @click="showPassword = !showPassword"
                  >
                    <svg v-if="showPassword" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.5 5.2A9.8 9.8 0 0 1 12 5c5.5 0 9 5 9 7a8.5 8.5 0 0 1-2 3M6.2 6.2C4.2 7.5 3 10.2 3 12c0 2 3.5 7 9 7 1.4 0 2.7-.3 3.8-.8" />
                    </svg>
                    <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
                <div v-if="errors.password" class="invalid-feedback d-block">{{ errors.password[0] }}</div>
              </div>
              <div class="col-12 col-md-6">
                <label class="form-label" for="password_confirmation">Confirm Password</label>
                <div class="input-group password-field" :class="{ 'is-invalid': errors.password_confirmation }">
                  <input
                    id="password_confirmation"
                    v-model="form.password_confirmation"
                    class="form-control"
                    :class="{ 'is-invalid': errors.password_confirmation }"
                    :type="showPasswordConfirmation ? 'text' : 'password'"
                    autocomplete="new-password"
                  />
                  <button
                    class="btn btn-outline-secondary password-toggle"
                    type="button"
                    :aria-label="showPasswordConfirmation ? 'Hide confirm password' : 'Show confirm password'"
                    :aria-pressed="showPasswordConfirmation"
                    @click="showPasswordConfirmation = !showPasswordConfirmation"
                  >
                    <svg v-if="showPasswordConfirmation" aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.5 5.2A9.8 9.8 0 0 1 12 5c5.5 0 9 5 9 7a8.5 8.5 0 0 1-2 3M6.2 6.2C4.2 7.5 3 10.2 3 12c0 2 3.5 7 9 7 1.4 0 2.7-.3 3.8-.8" />
                    </svg>
                    <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                      <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
                <div v-if="errors.password_confirmation" class="invalid-feedback d-block">
                  {{ errors.password_confirmation[0] }}
                </div>
              </div>
            </div>

            <button class="btn btn-primary w-100 mt-4" type="submit" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
              Register
            </button>
          </form>

          <p class="text-center text-secondary mt-4 mb-0">
            Already have an account?
            <RouterLink to="/login">Login</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AlertMessage from '@/components/AlertMessage.vue'
import { register } from '@/api/auth'
import { useAuth } from '@/composables/useAuth'

const router = useRouter()
const { setAuth } = useAuth()

const form = reactive({
  name: '',
  email: '',
  password: '',
  password_confirmation: '',
})
const errors  = ref({})
const loading = ref(false)
const notice  = ref('')
const showPassword             = ref(false)
const showPasswordConfirmation = ref(false)

const submit = async () => {
  loading.value = true
  errors.value  = {}
  notice.value  = ''

  try {
    const { data } = await register(form)       // POST /api/register
    setAuth(data.data.token, data.data.user)    // auto-login, token stored
    router.push('/products')                    // go straight in, no redirect delay
  } catch (error) {
    if (error.response?.status === 422) {
      errors.value = error.response.data.errors ?? {}
    } else {
      notice.value = 'Registration failed. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>