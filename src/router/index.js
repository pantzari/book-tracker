import {
  createRouter,
  createWebHashHistory,
  createWebHistory,
} from "vue-router";

import Home from "../views/Home.vue";
import BookDetails from "../views/BookDetails.vue";

const history =
  window.location.protocol === "file:"
    ? createWebHashHistory()
    : createWebHistory();

const router = createRouter({
  history,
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
