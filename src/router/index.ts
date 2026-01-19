import { createRouter, createWebHistory } from 'vue-router'
//import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      //component: HomeView,
      component: () => import('@/views/HomeView.vue'), //dynamic imports => Lazy Load Routes
    },
    {
      path: '/projects',
      name: 'projects',
      component: () => import('@/views/ProjectsView.vue'),
    },
  ],
})

export default router
