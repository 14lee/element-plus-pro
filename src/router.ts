import { createRouter, createWebHashHistory } from 'vue-router'

export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('./pages/home.vue')
    },
    {
      path: '/form',
      name: 'form',
      component: () => import('./pages/form.vue')
    },
    {
      path: '/pro-form-demo',
      name: 'pro-form-demo',
      component: () => import('./pages/pro-form-demo.vue')
    },
    {
      path: '/vue-tsx',
      name: 'vue-tsx',
      component: () => import('./pages/vue-tsx.vue')
    }
  ],
})
