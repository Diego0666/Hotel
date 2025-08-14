<!-- src/components/MyButton.vue -->
<template>
  <q-btn
    :label="label"
    :color="color"
    :icon="icon"
    :to="to"
    @click="handleClick"
    class="q-mb-sm"
    rounded
  />
</template>

<script setup>
defineProps({
  label: String,
  color: String,
  icon: String,
  to: [String, Object],
  onClick: Function
});

function handleClick(e) {
  if (typeof onClick === 'function') {
    onClick(e);
  }
}
</script>
