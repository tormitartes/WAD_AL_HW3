import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import SignupView from '../views/SignupView.vue'
import AddPostView from '../views/AddPostView.vue'
import ContactsView from '../views/ContactsView.vue'
import LoginView from '../views/LoginView.vue'
import PostView from '../views/PostView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { requiresAuth: true },
  },
  {
    path: '/signup',
    name: 'signup',
    component: SignupView,
  },
  {
    path: '/posts/new',
    name: 'add-post',
    component: AddPostView,
    meta: { requiresAuth: true }
  },
    {
    path: '/posts/:id',
    name: 'post',
    component: PostView,
    meta: { requiresAuth: true },
  },
  { path: '/posts', redirect: '/' },
  {
    path: '/contacts',
    name: 'contacts',
    component: ContactsView,
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

router.beforeEach(async (to) => {
  if (!to.meta.requiresAuth) {
    return
  }

  try {
    const response = await fetch('/api/session')

    if (response.ok) {
      return
    }
  } catch {
    // Kui server ei vasta, suuname samuti sisselogimisvaatesse.
  }

  return { name: 'login' }
})

export default router