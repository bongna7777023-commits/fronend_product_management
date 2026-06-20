<template>
  <div class="product-list-view">
    <h1>Products</h1>
    <router-link to="/products/new" class="btn-new">New Product</router-link>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Price</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="product in products" :key="product.id">
          <td>{{ product.name }}</td>
          <td>{{ product.price }}</td>
          <td>
            <router-link :to="`/products/${product.id}`">View</router-link>
            <router-link :to="`/products/${product.id}/edit`">Edit</router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const products = ref([])
</script>

<style scoped>
.product-list-view {
  padding: 2rem;
}

.btn-new {
  display: inline-block;
  margin-bottom: 1rem;
  padding: 0.5rem 1rem;
  background-color: #4CAF50;
  color: white;
  text-decoration: none;
  border-radius: 4px;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

th {
  background-color: #f5f5f5;
  font-weight: bold;
}

a {
  color: #0066cc;
  text-decoration: none;
  margin-right: 1rem;
}

a:hover {
  text-decoration: underline;
}
</style>
