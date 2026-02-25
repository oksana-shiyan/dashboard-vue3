import { createRouter, createWebHistory } from 'vue-router';
import auth from 'src/middleware/auth';

import LoginView from 'pages/auth/LoginView.vue';
import HomeView from 'pages/IndexPage.vue';
import UserList from 'pages/user/UserList.vue';
import UserView from 'pages/user/UserView.vue';
import SettingList from 'pages/settings/SettingList.vue';

import AuthLayout from 'layouts/AuthLayout.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'login',
      component: LoginView,
      meta: {
        layout: AuthLayout,
      },
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      beforeEnter: [auth],
    },
    {
      path: '/users',
      beforeEnter: [auth],
      children: [
        {
          path: '',
          name: 'users',
          component: UserList,
        },
        {
          path: ':id',
          name: 'show-user',
          component: UserView,
        },
      ],
    },
    {
      path: '/settings',
      beforeEnter: [auth],
      children: [
        {
          path: '',
          name: 'settings',
          component: SettingList,
        },
      ],
    },
  ],
});

export default router;
