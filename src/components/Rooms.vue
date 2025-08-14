<!-- src/pages/Home.vue o cualquier vista -->
<template>
  <div class="q-pa-md">
    <MyButton
      label="Ver más"
      color="secondary"
      icon="visibility"
      rounded
      :onClick="verMas"
    />

    <MyButton
      label="Ir a Habitaciones"
      color="primary"
      icon="hotel"
      :to="{ path: '/rooms' }"
    />
  </div>
</template>

<script setup>
import MyButton from 'src/components/MyButton.vue';

function verMas() {
  console.log('Click en Ver más');
}
</script>
