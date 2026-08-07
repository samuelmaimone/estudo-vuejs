import { createRouter, createWebHistory } from "vue-router"

import HomeView from "../views/HomeView.vue"
import CadastroView from "../views/CadastroView.vue"
import EditarView from "../views/EditarView.vue"
import VisualizarView from "@/views/VisualizarView.vue"

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: "/",
            name: "home",
            component: HomeView
        },
        {
            path: "/cadastro",
            name: "cadastro",
            component: CadastroView
        },
        {
            path: "/editar/:id",
            name: "editar",
            component: EditarView
        },
        {
            path: "/visualizar/:id",
            name: "visualizar",
            component: VisualizarView
        }
    ]
})

export default router