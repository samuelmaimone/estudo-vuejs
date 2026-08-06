<script setup>
    import ListarItens from '../components/ListarItens.vue'
    const props = defineProps({
        itens: Array,
        totalItens: Number,
        somaPrecos: Number,
        mediaPrecos: Number,
        removerItem: Function
    })

</script>

<template>
  <div>
    <ListarItens
        :itens="props.itens"
        @remove-item="props.removerItem"
    />
    <p v-if="totalItens === 0"><b>Nenhum </b>item cadastrado!!!!</p>
    <router-link v-if="totalItens !== 0" to="/cadastro"><button type="button">Cadastrar outro item</button><br><br><br></router-link>
    <router-link v-else to="/cadastro"><button type="button">Cadastrar item</button><br><br><br></router-link>
    <div id="estatisticas">
      <p><b>Total de itens:</b> {{ totalItens }}</p>
      <p><b>Preco total:</b> R${{ somaPrecos }}</p>
      <p><b>Media de preços:</b> R${{ mediaPrecos }}</p>
    </div>
  </div>
</template>

<style scoped>
    .lista {
        margin-bottom: 40px
    }

    #estatisticas {
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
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
