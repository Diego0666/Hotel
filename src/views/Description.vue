<template>
  <div class="q-pa-md flex flex-center column items-center">
    <!-- Imagen del hotel -->
    <q-img
      src="https://revistadiners.com.co/wp-content/uploads/2022/10/SofitelSantaClara_Hotel_Colombia.jpg"
      alt="Hotel Santorini"
      :ratio="16/9"
      class="rounded-borders shadow-2 q-mb-md small-img"
    >
      <div class="absolute-bottom text-h6 text-white text-center bg-transparent">
        Bienvenido a Hotel Santorini
      </div>
    </q-img>

    <!-- Tarjeta de descripción -->
    <q-card class="q-pa-md shadow-2" style="max-width: 600px; width: 100%;">
      <q-card-section>
        <div class="text-h6 text-primary q-mb-sm">
          Vive una experiencia inolvidable
        </div>
        <div class="text-body1 q-mb-md">
          El Hotel Santorini fue fundado en el año <strong>2002</strong> con la misión de ofrecer 
          una experiencia de lujo frente al mar Caribe. Desde entonces, se ha consolidado como uno 
          de los destinos turísticos más exclusivos de Colombia.
        </div>

        <div class="text-body1 q-mb-md">
          Nuestras instalaciones cuentan con más de 50 habitaciones de lujo,
          restaurante gourmet, spa, piscina infinita, actividades acuáticas, salones para eventos y más. 
          Nos destacamos por ofrecer atención personalizada y experiencias únicas para familias, parejas 
          y viajeros de negocios.
        </div>

        <div class="text-body1 q-mb-md">
          📍 Dirección: Calle 123, Isla Paraíso, Colombia<br>
          🕒 Check-in: 3:00 p.m. | Check-out: 12:00 p.m.<br>
          ✉️ Email: contacto@hotelsantorini.com<br>
          📞 Teléfono: +57 300 000 0000
        </div>

        <div class="text-subtitle2 text-primary q-mb-sm">Síguenos en redes sociales:</div>
        <div class="row q-gutter-sm">
          <q-btn flat round icon="mdi-facebook" color="indigo-7" @click="openLink('https://facebook.com/hotelsantorini')" />
          <q-btn flat round icon="mdi-instagram" color="pink-6" @click="openLink('https://instagram.com/hotelsantorini')" />
          <q-btn flat round icon="mdi-twitter" color="blue-6" @click="openLink('https://twitter.com/hotelsantorini')" />
          <q-btn flat round icon="mdi-youtube" color="red-5" @click="openLink('https://youtube.com/hotelsantorini')" />
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
function openLink(url) {
  window.open(url, '_blank')
}
</script>

<style scoped>
.rounded-borders {
  border-radius: 12px;
  overflow: hidden;
}
.small-img {
  max-width: 850px;
  width: 100%;
}
</style>
