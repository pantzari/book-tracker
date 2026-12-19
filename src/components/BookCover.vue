<script setup>
import { ref, watch } from "vue";

const props = defineProps({
  src: {
    type: String,
    required: true,
  },
  alt: {
    type: String,
    default: "",
  },
});

const loaded = ref(false);
const failed = ref(false);

watch(
  () => props.src,
  () => {
    loaded.value = false;
    failed.value = false;
  },
);
</script>

<template>
  <span
    class="book-cover"
    :class="{ 'is-loaded': loaded, 'has-error': failed }"
    :aria-busy="!loaded && !failed"
  >
    <span class="cover-placeholder" aria-hidden="true">
      {{ failed ? "Cover unavailable" : "" }}
    </span>
    <img
      :src="src"
      :alt="alt"
      loading="lazy"
      decoding="async"
      @load="loaded = true"
      @error="failed = true"
    />
  </span>
</template>
