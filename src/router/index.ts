import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'
import files from '../components/apps/files/HomePage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [ 
    // {
    //   path: '/',
    //   name: 'home',
    //   component: HomeView,
    // },
    // {
    //   path: '/about',
    //   name: 'about',
    //   // route level code-splitting
    //   // this generates a separate chunk (About.[hash].js) for this route
    //   // which is lazy-loaded when the route is visited.
    //   component: () => import('../views/AboutView.vue'),
    // },
    {
      path: '/files',
      name: 'files',
      component: files,
      // children: [
      //   {
      //     path: ':path(.*)*',
      //     name: 'file-path',
      //     component: () => import(''),
      //   },
      // ]
    },
    {
      path: '/upload',
      name: 'upload',
      component: () => import('../components/testing_function/FileUpload.vue'),
    },
    {
      path: '/GetFolder',
      name: 'GetFolder',
      component: () => import('../components/testing_function/GetFolder.vue'),
    },
    {
      path:'/pathselect',
      name:'pathselect',
      component:()=>import('../components/testing_function/PathSelect.vue'),
    },
    {
      path:'/addfolder/:id?',
      name:'addfolder',
      component:()=>import('../components/testing_function/AddFolder.vue'),
    }
  ],
})

export default router
