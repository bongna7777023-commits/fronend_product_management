<template>
  <div class="stock-gauge">
    <div class="gauge-label">Stock Level</div>
    <div class="gauge-container">
      <div class="gauge-fill" :style="{ width: stockPercentage + '%' }"></div>
    </div>
    <div class="gauge-value">{{ stock }} / {{ max }}</div>
  </div>
</template>

<script setup>
import { defineProps, computed } from 'vue'

const props = defineProps({
  stock: {
    type: Number,
    default: 0
  },
  max: {
    type: Number,
    default: 100
  }
})

const stockPercentage = computed(() => {
  return (props.stock / props.max) * 100
})
</script>

<style scoped>
.stock-gauge {
  padding: 10px;
}

.gauge-label {
  font-weight: bold;
  margin-bottom: 5px;
}

.gauge-container {
  width: 100%;
  height: 20px;
  background-color: #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
}

.gauge-fill {
  height: 100%;
  background-color: #4CAF50;
  transition: width 0.3s ease;
}

.gauge-value {
  margin-top: 5px;
  font-size: 0.9rem;
  color: #666;
}
</style>
