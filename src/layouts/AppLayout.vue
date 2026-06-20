<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container page-shell">
        <RouterLink class="navbar-brand" :to="isAuthenticated ? '/products' : '/login'">Product Management</RouterLink>
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div id="mainNavbar" class="collapse navbar-collapse">
          <ul v-if="isAuthenticated" class="navbar-nav me-auto gap-lg-2">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/products">Products</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/categories">Categories</RouterLink>
            </li>
          </ul>
          <div v-if="isAuthenticated" class="d-flex flex-column flex-lg-row align-items-lg-center gap-2 ms-lg-auto">
            <span class="navbar-text text-white-50">{{ user?.name }}</span>
            <button class="btn btn-outline-light btn-sm" type="button" @click="logout">Logout</button>
          </div>
          <ul v-else class="navbar-nav ms-auto gap-lg-2">
            <li class="nav-item">
              <RouterLink class="nav-link" to="/login">Login</RouterLink>
            </li>
            <li class="nav-item">
              <RouterLink class="nav-link" to="/register">Register</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <main class="container page-shell py-4">
      <RouterView />
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, watch } from "vue";
import { useRoute, useRouter } from "vue-router";
// import api from "../services//api";
import api from "@/api/axios";

const route = useRoute();
const router = useRouter();
const user = ref(JSON.parse(localStorage.getItem("auth_user") || "null"));
const token = ref(localStorage.getItem("auth_token"));

const isAuthenticated = computed(() => Boolean(token.value));

const loadUser = async () => {
  token.value = localStorage.getItem("auth_token");

  if (!token.value) {
    user.value = null;
    return;
  }

  const response = await api.get("/user");
  user.value = response.data.data;
  localStorage.setItem("auth_user", JSON.stringify(user.value));
};

const logout = async () => {
  try {
    await api.post("/logout");
  } finally {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    token.value = null;
    user.value = null;
    router.push("/login");
  }
};

watch(
  () => route.fullPath,
  () => {
    token.value = localStorage.getItem("auth_token");
    user.value = JSON.parse(localStorage.getItem("auth_user") || "null");

    if (route.meta.requiresAuth) {
      loadUser();
    }
  },
);

onMounted(loadUser);
</script>
