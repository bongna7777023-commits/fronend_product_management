<template>
  <div class="product-form-view">
    <h1>Product Form</h1>
    <form>
      <div class="form-group">
        <label for="name">Product Name</label>
        <input id="name" v-model="form.name" type="text" />
      </div>
      <div class="form-group">
        <label for="price">Price</label>
        <input id="price" v-model.number="form.price" type="number" />
      </div>
      <button type="submit">Save</button>
    </form>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const form = reactive({
  name: '',
  price: 0
})
</script>

<style scoped>
.product-form-view {
  padding: 2rem;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ddd;
  border-radius: 4px;
}

button {
  background-color: #4CAF50;
  color: white;
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background-color: #45a049;
}
</style>
