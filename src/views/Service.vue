<template>
  <div class="q-pa-md">
    <q-card
      v-for="service in services"
      :key="service.id"
      class="q-mb-md"
      flat
      bordered
      style="display: flex; align-items: center;"
    >
      <q-icon :name="service.icon" size="48px" class="q-mr-md" />

      <q-card-section>
        <div class="text-h6">{{ service.name }}</div>
        <div>{{ service.description }}</div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
const services = [
  {
    id: 1,
    name: 'Piscina al aire libre',
    icon: 'pool',
    description: 'Disfrute de nuestra piscina al aire libre climatizada, perfecta para relajarse y hacer ejercicio en cualquier momento del día.',
  },
  {
    id: 2,
    name: 'Spa y Centro de Bienestar',
    icon: 'spa',
    description: 'Relájese y rejuvenezca con nuestro spa de servicio completo, que incluye masajes, sauna y tratamientos de belleza.',
  },
  {
    id: 3,
    name: 'Servicio de lavandería',
    icon: 'local_laundry_service',
    description: 'Servicio de lavandería y tintorería profesional con entrega al día siguiente.',
  },
  {
    id: 4,
    name: 'Estacionamiento Privado',
    icon: 'local_parking',
    description: 'Estacionamiento privado seguro disponible para huéspedes con vigilancia las 24 horas.',
  },
  {
    id: 5,
    name: 'Alquiler de bicicletas',
    icon: 'directions_bike',
    description: 'Explore la zona a su propio ritmo con nuestro conveniente servicio de alquiler de bicicletas.',
  },
]
</script>