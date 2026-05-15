import { createRouter, createWebHistory } from "vue-router";
import ListView from "../views/Listview.vue";
import ItemView from "../views/Itemview.vue";
 

const routes = [
  {
    path: "/",
    component: ListView,
  },
  {
    path: "/list/:id",
    component: ItemView,
  },
];
 
export default createRouter({
  history: createWebHistory(),
  routes,
});
 