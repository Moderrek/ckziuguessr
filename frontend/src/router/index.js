import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

// ===========================
// Route Name Constants
// ===========================
export const ROUTE_NAMES = {
    HOME: 'strona-glowna',
    GAME: 'gra',
    CKZIU: 'ckziu',
    LEADERBOARD: 'leaderboard',
    CONTACT: 'kontakt',
    DEVLOG: 'devlog',
    NOT_FOUND: 'notfound',
}

// ===========================
// Route Definitions
// ===========================

// Main routes (eagerly loaded)
const mainRoutes = [
    {
        path: '/',
        name: ROUTE_NAMES.HOME,
        component: HomeView,
    },
]

// Game-related routes (lazy-loaded)
const gameRoutes = [
    {
        path: '/gra',
        name: ROUTE_NAMES.GAME,
        component: () => import('../views/GameView.vue'),
    },
    {
        path: '/leaderboard',
        name: ROUTE_NAMES.LEADERBOARD,
        component: () => import('../views/LeaderboardView.vue'),
    },
]

// Information routes (lazy-loaded)
const infoRoutes = [
    {
        path: '/ckziu',
        name: ROUTE_NAMES.CKZIU,
        component: () => import('../views/CKZiUView.vue'),
    },
    {
        path: '/kontakt',
        name: ROUTE_NAMES.CONTACT,
        component: () => import('../views/KontaktView.vue'),
    },
    {
        path: '/devlog',
        name: ROUTE_NAMES.DEVLOG,
        component: () => import('../views/DevLogView.vue'),
    },
]

// Fallback route (must be last)
const fallbackRoute = [
    {
        path: '/:pathMatch(.*)*',
        name: ROUTE_NAMES.NOT_FOUND,
        component: () => import('../views/NotFound.vue'),
    },
]

// Router Configuration
const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        ...mainRoutes,
        ...gameRoutes,
        ...infoRoutes,
        ...fallbackRoute,
    ],
})

export default router
