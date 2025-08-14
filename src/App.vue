<template>
  <q-layout view="hHh lpR fFf">
    <!-- HEADER (más alto) -->
    <q-header elevated class="bg-grey-10 text-white header-height">
      <q-toolbar class="header-toolbar">
        <q-toolbar-title>Hotel Santorini</q-toolbar-title>

        <q-btn flat label="Inicio" to="/" />
        <q-btn flat label="Habitaciones" to="/Rooms" />
        <q-btn flat label="Gastronomía" to="/Buy" />
        <q-btn flat label="Deportes Extremos" to="/Sports" />
        <q-btn flat label="Servicios" to="/Service" />
      </q-toolbar>
    </q-header>

    <!-- CONTENIDO -->
    <q-page-container>
      <router-view />
    </q-page-container>

    <q-footer elevated class="bg-grey-10 text-white footer-height">
      <q-toolbar class="footer-container q-pa-sm q-gutter-md">
        <!-- Sección izquierda -->
        <div class="footer-section">
          <div class="text-h6">Hotel Santorini</div>
          <div class="text-caption">
            Tu paraíso frente al mar. Habitaciones de lujo, gastronomía y aventuras.
          </div>
        </div>

        <!-- Sección derecha -->
        <div class="footer-section">
          <div class="text-subtitle2 q-mb-sm">Contáctanos</div>
          <div class="text-caption">📞 Teléfono: +57 300 000 0000</div>
        </div>
      </q-toolbar>
    </q-footer>
  </q-layout>
</template>

<style scoped>

.header-height {
  min-height: 60px; 
}

.header-toolbar {
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

.footer-container {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.footer-section {
  max-width: 600px;
}
</style>
