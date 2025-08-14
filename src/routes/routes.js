import { createRouter, createWebHistory } from 'vue-router'

import Description from '../views/Description.vue'
import Rooms from '../views/Rooms.vue'
import Sports from '../views/Sports.vue'
import Buy from '../views/Buy.vue'
import Service from '../views/Service.vue'

const routes = [
  { path: '/', component: Description },
  { path: '/Rooms', component: Rooms },
  { path: '/Sports', component: Sports },
  { path: '/Buy', component: Buy },
  { path: '/Service', component: Service }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})
