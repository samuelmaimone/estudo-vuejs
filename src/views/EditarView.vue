<script setup>
import { useRoute } from "vue-router"
import Formulario from "../components/Formulario.vue"

const route = useRoute()

const props = defineProps({
    itens: Array,
    editarItem: Function
})

const item = props.itens.find(function(itemAtual){
    return itemAtual.id == route.params.id
})
</script>

<template>
    <div>
        <Formulario
            :item="item"
            @edit-item="props.editarItem"
        />
    </div>
</template>