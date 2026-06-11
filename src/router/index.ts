import { createRouter, createWebHistory } from 'vue-router'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Home,
      meta: { title: '首页', nav: true },
    },
    {
      path: '/category/:id',
      name: 'category',
      component: () => import('@/views/CraftCategory.vue'),
      meta: { title: '工艺分类' },
    },
    {
      path: '/craft/:id',
      name: 'craft-detail',
      component: () => import('@/views/CraftDetail.vue'),
      meta: { title: '工艺详情' },
    },
    {
      path: '/site',
      name: 'site-showcase',
      component: () => import('@/views/SiteShowcase.vue'),
      meta: { title: '样板工地', nav: true },
    },
    {
      path: '/about',
      name: 'about',
      component: () => import('@/views/About.vue'),
      meta: { title: '关于我们', nav: true },
    },
    {
      path: '/construction',
      name: 'construction',
      component: () => import('@/views/ConstructionDark.vue'),
      meta: { title: '了解施工管理', nav: false },
    },
  ],
  scrollBehavior() {
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const title = to.meta.title as string
  if (title) {
    document.title = title === '首页' ? '匠心工艺 - 装修工艺工法展示' : `${title} - 匠心工艺`
  }
})

export default router
