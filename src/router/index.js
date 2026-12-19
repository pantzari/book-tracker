import { createRouter, createWebHistory } from "vue-router";

import Home from "../views/Home.vue";
import BookDetails from "../views/BookDetails.vue";

const router = createRouter({
  history: createWebHistory(),

  routes: [
    {
      path: "/",
      component: Home,
    },
    {
      path: "/books/:id",
      component: BookDetails,
    },
  ],
});

export default router;
