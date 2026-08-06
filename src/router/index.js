import { createRouter, createWebHistory } from "vue-router"

import HomeView from "../views/HomeView.vue"
import CadastroView from "../views/CadastroView.vue"
import EditarView from "../views/EditarView.vue"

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
        }
    ]
})

export default router