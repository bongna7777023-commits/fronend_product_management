<template>
  <div class="category-list-view">
    <h1>Categories</h1>
    <router-link to="/categories/new" class="btn-new">New Category</router-link>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="category in categories" :key="category.id">
          <td>{{ category.name }}</td>
          <td>
            <router-link :to="`/categories/${category.id}`">View</router-link>
            <router-link :to="`/categories/${category.id}/edit`">Edit</router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const categories = ref([])
</script>

<style scoped>
.category-list-view {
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
