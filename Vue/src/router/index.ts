import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router';
import InboxView from '../views/InboxView.vue';
import SentMailView from '../views/SentMailView.vue';
import SpamView from '../views/SpamView.vue';
import TrashView from '../views/TrashView.vue';

export const routes: RouteRecordRaw[] = [
  { path: '/inbox', component: InboxView },
  { path: '/sent-mail', component: SentMailView },
  { path: '/trash', component: TrashView },
  { path: '/spam', component: SpamView },
  { path: '/:pathMatch(.*)*', redirect: '/inbox' },
];

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

export default router;
