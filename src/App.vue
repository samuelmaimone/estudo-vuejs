<script setup>
  import { ref, computed } from 'vue'
  import Navbar from './components/Navbar.vue'
  import Footer from './components/Footer.vue'

  const itens = ref([])
  const proxId = ref(1)

  const totalItens = computed(function(){
    return itens.value.length
  })

  const somaPrecos = computed(function(){
    let soma = 0;
    for(let item of itens.value){
      soma += item.preco
    }
    return soma
  })

  const mediaPrecos = computed(function(){
    if(totalItens.value === 0){
      return 0
    }
    return (somaPrecos.value / totalItens.value)
  })
  
  function adicionarItem(item) {
    item.id = proxId.value

    proxId.value++

    itens.value.push(item)

  }

  function removerItem(id) {
    itens.value = itens.value.filter(function (itemAtual) {
      return itemAtual.id !== id
    })
  }

  function editarItem(itemEditado) {
    const item = itens.value.find(function(itemAtual) {
      return itemAtual.id === itemEditado.id
    })

    if (item) {
      item.nome = itemEditado.nome
      item.preco = itemEditado.preco
      item.data = itemEditado.data
      item.categoria = itemEditado.categoria
      item.status = itemEditado.status
      item.desc = itemEditado.desc
    }
  }

</script>

<template>
  <Navbar />

  <main class="main-container">
    <RouterView v-slot="{ Component }">
      <component
        :is="Component"
        :itens="itens"
        :total-itens="totalItens"
        :soma-precos="somaPrecos"
        :media-precos="mediaPrecos"
        :adicionar-item="adicionarItem"
        :remover-item="removerItem"
        :editar-item="editarItem"
      />
    </RouterView>
  </main>

  <Footer />
</template>

<style>
  * {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    padding: 0;
    margin: 0;
    box-sizing: border-box;
  }

  .main-container {
    max-width: 1200px;
    min-height: calc(100vh - 260px);
    margin: 30px auto;
    padding: 0 20px;
  }

  h1 {
    text-align: center;
    font-size: 42px;
    margin-bottom: 30px;
  }

</style>