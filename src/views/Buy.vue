<template>
  <div class="q-pa-md">
    <q-card
      v-for="item in gastronomy"
      :key="item.id"
      class="q-mb-md"
      flat
      bordered
      style="display: flex; align-items: center;"
    >
      <q-img
        v-if="item.image"
        :src="item.image"
        :alt="item.name"
        style="width: 120px; height: 80px;"
        class="q-mr-md"
      />
      <q-icon
        v-else
        :name="item.icon"
        size="48px"
        class="q-mr-md"
      />

      <q-card-section>
        <div class="text-h6">{{ item.name }}</div>
        <div>{{ item.description }}</div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
const gastronomy = [
  {
    id: 1,
    name: 'Restaurante de autor',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4',
    description: 'Experimente la cocina gourmet internacional en un ambiente elegante, con una selección de vinos finos y platos exclusivos elaborados por nuestros mejores chefs',
  },
  {
    id: 2,
    name: 'Desayuno Buffet',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836',
    description: 'Comience su día con un delicioso buffet que incluye pasteles frescos, frutas de temporada y una variedad de opciones frías y calientes.',
  },
  {
    id: 3,
    name: 'Bar junto a la piscina',
    image: 'https://www.riu.com/blog/wp-content/uploads/2017/11/Bar-Piscina-Riu-Republica.jpg',
    description: 'Relájese junto a la piscina con cócteles refrescantes, aperitivos ligeros y un ambiente informal.',
  },
  {
    id: 4,
    name: 'Cafetería y Pastelería',
    image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55',
    description: 'Disfrute de cafés artesanales, pasteles frescos y dulces en un acogedor rincón de nuestro vestíbulo.',
  },
  {
    id: 5,
     name: 'Servicio a la habitación',
    icon: 'room_service', // usa ícono si no tienes imagen
    description: 'Disfrute de servicio a la habitación las 24 horas con una amplia selección de comidas, bocadillos y bebidas entregadas directamente a su habitación.',
  },
]
</script>