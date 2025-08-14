<template>
  <div class="q-pa-md">
    <q-card
      v-for="sport in sports"
      :key="sport.id"
      class="q-mb-md"
      flat
      bordered
      style="display: flex; align-items: center;"
    >
      <q-icon :name="sport.icon" size="48px" class="q-mr-md" />
      
      <q-card-section>
        <div class="text-h6">{{ sport.name }}</div>
        <div>{{ sport.description }}</div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
const sports = [
  {
    id: 1,
    name: 'Paracaidismo',
    icon: 'paragliding', // no existe parachute, usé 'paragliding'
    description: 'Experimenta la emoción de caer en picada desde miles de pies en un salto controlado.',
  },
  {
    id: 2,
    name: 'Salto en bungee',
    icon: 'sports_gymnastics',
    description: 'Salta desde grandes alturas con un cordón elástico asegurado para una descarga de adrenalina.',
  },
  {
    id: 3,
    name: 'Escalada en roca',
    icon: 'terrain',
    description: 'Escale formaciones rocosas naturales o paredes de roca artificiales con arnés y equipo de seguridad.',
  },
  {
    id: 4,
    name: 'Ciclismo de montaña',
    icon: 'directions_bike',
    description: 'Montar en bicicleta fuera de la carretera sobre terrenos accidentados para vivir una aventura y hacer ejercicio.',
  },
  {
    id: 5,
    name: 'Tabla a vela',
    icon: 'toys',
    description: 'Combine la navegación y el surf en una tabla equipada con una vela para deslizarse sobre el agua.',
  },
]
</script>