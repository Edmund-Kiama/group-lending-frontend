import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useAuthStore } from '@/stores/auth.store'

const routes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/auth/Login.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/signup',
    name: 'Signup',
    component: () => import('../views/auth/Signup.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/forgot-password',
    name: 'ForgotPassword',
    component: () => import('../views/auth/ForgotPassword.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/reset-password/:resetToken',
    name: 'ResetPassword',
    component: () => import('../views/auth/ResetPasswordForm.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/verify-email',
    name: 'VerifyEmail',
    component: () => import('../components/pages/verify-email-page/VerifyEmail.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/',
    name: 'Chat',
    component: () => import('../components/pages/chat-page/Chat.page.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/group/:groupId',
    name: 'GroupDetails',
    component: () => import('../components/pages/group-details-page/GroupDetails.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/user/:userId',
    name: 'UserDetails',
    component: () => import('../components/pages/user-details-page/UserDetails.page.vue'),
    meta: { requiresAuth: true },
  },
  {
    path: '/meetings',
    name: 'Meetings',
    component: () => import('../components/pages/meeting-page/Meeting.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/invites',
    name: 'Invites',
    component: () => import('../components/pages/invites-page/Invites.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/elections',
    name: 'Elections',
    component: () => import('../components/pages/election-page/Election.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/notifications',
    name: 'Notifications',
    component: () => import('../components/pages/notifications-page/Notifications.page.vue'),
    meta: { requiresAuth: false },
  },
  {
    path: '/profile',
    name: 'Profile',
    meta: { requiresAuth: false },
    children: [
      {
        path: '',
        name: 'profile.home',
        component: () => import('../components/pages/profile-page/Profile.page.vue'),
      },
      {
        path: 'settings', // /profile/settings
        name: 'profile.settings',
        component: () => import('../components/pages/setting-page/Settings.page.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation guard for protected routes
router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore()
  const isAuthenticated = authStore.isAuthenticated

  if (to.meta.requiresAuth && !isAuthenticated) {
    next('/login')
  } else if (
    (to.path === '/login' || to.path === '/signup' || to.path.startsWith('/reset-password')) &&
    isAuthenticated
  ) {
    next('/')
  } else {
    next()
  }
})

export default router
