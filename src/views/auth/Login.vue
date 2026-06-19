<template>
  <section class="row justify-content-center">
    <div class="col-12 col-md-8 col-lg-5">
      <div class="card">
        <div class="card-body p-4">
          <h1 class="h3 mb-1">Login</h1>
          <p class="text-secondary mb-4">Access your product management workspace.</p>

          <AlertMessage :message="notice" type="danger" @close="notice = ''" />

          <form @submit.prevent="submit">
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

            <div class="mb-3">
              <label class="form-label" for="password">Password</label>
              <div class="input-group password-field" :class="{ 'is-invalid': errors.password }">
                <input
                  id="password"
                  v-model="form.password"
                  class="form-control"
                  :class="{ 'is-invalid': errors.password }"
                  :type="showPassword ? 'text' : 'password'"
                  autocomplete="current-password"
                />
                <button
                  class="btn btn-outline-secondary password-toggle"
                  type="button"
                  :aria-label="showPassword ? 'Hide password' : 'Show password'"
                  :aria-pressed="showPassword"
                  @click="showPassword = !showPassword"
                >
                  <svg v-if="showPassword" aria-hidden="true" viewBox="0 0 24 24">
                    <path
                      d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.5 5.2A9.8 9.8 0 0 1 12 5c5.5 0 9 5 9 7a8.5 8.5 0 0 1-2 3M6.2 6.2C4.2 7.5 3 10.2 3 12c0 2 3.5 7 9 7 1.4 0 2.7-.3 3.8-.8"
                    />
                  </svg>
                  <svg v-else aria-hidden="true" viewBox="0 0 24 24">
                    <path d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </button>
              </div>
              <div v-if="errors.password" class="invalid-feedback d-block">{{ errors.password[0] }}</div>
            </div>

            <button class="btn btn-primary w-100" type="submit" :disabled="loading">
              <span v-if="loading" class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
              Login
            </button>
          </form>

          <p class="text-center text-secondary mt-4 mb-0">
            Need an account?
            <RouterLink to="/register">Register</RouterLink>
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import AlertMessage from "../../components/AlertMessage.vue";
import api from "../../services/api";

const route = useRoute();
const router = useRouter();
const form = reactive({
  email: "",
  password: "",
});
const errors = ref({});
const loading = ref(false);
const notice = ref("");
const showPassword = ref(false);

const submit = async () => {
  loading.value = true;
  errors.value = {};
  notice.value = "";

  try {
    const response = await api.post("/login", form);
    localStorage.setItem("auth_token", response.data.data.token);
    localStorage.setItem("auth_user", JSON.stringify(response.data.data.user));
    router.push(route.query.redirect || "/products");
  } catch (error) {
    if (error.response?.status === 422) {
      errors.value = error.response.data.errors || {};
    } else {
      notice.value = "Unable to login. Please try again.";
    }
  } finally {
    loading.value = false;
  }
};
</script>
