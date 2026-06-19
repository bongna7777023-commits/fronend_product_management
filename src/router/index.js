import { createRouter, createWebHistory } from "vue-router";
import CategoryForm from "../views/categories/CategoryForm.vue";
import CategoryList from "../views/categories/CategoryList.vue";
import Login from "../views/auth/Login.vue";
import Register from "../views/auth/Register.vue";
import ProductForm from "../views/products/ProductForm.vue";
import ProductList from "../views/products/ProductList.vue";

const routes = [
  { path: "/", redirect: "/products" },
  { path: "/login", name: "login", component: Login, meta: { guestOnly: true } },
  { path: "/register", name: "register", component: Register, meta: { guestOnly: true } },
  { path: "/categories", name: "categories.index", component: CategoryList, meta: { requiresAuth: true } },
  { path: "/categories/create", name: "categories.create", component: CategoryForm, meta: { requiresAuth: true } },
  {
    path: "/categories/:id/edit",
    name: "categories.edit",
    component: CategoryForm,
    props: true,
    meta: { requiresAuth: true },
  },
  { path: "/products", name: "products.index", component: ProductList, meta: { requiresAuth: true } },
  { path: "/products/create", name: "products.create", component: ProductForm, meta: { requiresAuth: true } },
  {
    path: "/products/:id/edit",
    name: "products.edit",
    component: ProductForm,
    props: true,
    meta: { requiresAuth: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to) => {
  const isAuthenticated = Boolean(localStorage.getItem("auth_token"));

  if (to.meta.requiresAuth && !isAuthenticated) {
    return { name: "login", query: { redirect: to.fullPath } };
  }

  if (to.meta.guestOnly && isAuthenticated) {
    return { name: "products.index" };
  }

  return true;
});

export default router;
