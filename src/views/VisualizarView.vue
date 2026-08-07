<script setup>
    import ListarItens from '../components/ListarItens.vue'
    import { useRouter, useRoute } from 'vue-router'
    import { computed } from 'vue'

    const router = useRouter()
    const route = useRoute()

    const props = defineProps({
    itens: Array,
    removerItem: Function
    })

    const itemSelecionado = computed(() => {

    if (!props.itens) return null

    return props.itens.find(itemAtual =>
        itemAtual?.id == route.params.id
    )
    })

    const itensParaExibir = computed(() => {
        return itemSelecionado.value ? [itemSelecionado.value] : []
    })

    const removerRedirecionar = (id) => {
        props.removerItem(id)
        router.push('/')
    }

</script>

<template>
  <div>
    <ListarItens
      :itens="itensParaExibir"
      :mostrarVisualizar="false"
      @remove-item="removerRedirecionar"
    />

    <router-link to="/">
      <button type="button">Voltar</button>
    </router-link>

  </div>
</template>

<style scoped>
    .lista {
        margin-bottom: 40px
    }

    button {
        background-color: rgb(74, 123, 126);
        color: white;
        padding: 5px 10px;
        border: none;
        border-radius: 3px;
        font-size: 16px;
        cursor: pointer;
        margin-top: 10px
    }

    button:hover {
        background-color: rgb(62, 103, 105);
    }

</style>
