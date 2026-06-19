<template>
  <nav v-if="meta && meta.last_page > 1" aria-label="Pagination">
    <ul class="pagination justify-content-end flex-wrap gap-1 mb-0">
      <li class="page-item" :class="{ disabled: meta.current_page === 1 }">
        <button class="page-link" type="button" @click="$emit('change-page', meta.current_page - 1)">
          Previous
        </button>
      </li>
      <li
        v-for="page in pages"
        :key="page"
        class="page-item"
        :class="{ active: page === meta.current_page }"
      >
        <button class="page-link" type="button" @click="$emit('change-page', page)">
          {{ page }}
        </button>
      </li>
      <li class="page-item" :class="{ disabled: meta.current_page === meta.last_page }">
        <button class="page-link" type="button" @click="$emit('change-page', meta.current_page + 1)">
          Next
        </button>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import { computed } from "vue";

const props = defineProps({
  meta: {
    type: Object,
    default: null,
  },
});

defineEmits(["change-page"]);

const pages = computed(() => {
  if (!props.meta) return [];

  const current = props.meta.current_page;
  const last = props.meta.last_page;
  const start = Math.max(1, current - 2);
  const end = Math.min(last, current + 2);

  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
});
</script>
