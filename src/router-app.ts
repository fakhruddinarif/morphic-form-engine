import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: "/",
      name: "BuilderForm",
      component: () => import("./layouts/BuilderForm.vue"),
    },
    {
      path: "/preview",
      name: "Preview",
      component: () => import("./pages/PreviewPage.vue"),
    },
  ],
});

export default router;
