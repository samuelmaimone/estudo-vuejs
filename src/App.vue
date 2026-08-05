<script setup>
import { ref, computed } from 'vue';
import Formulario from './components/Formulario.vue';
import ListarItens from './components/ListarItens.vue';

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

</script>

<template>
  <div>
    <Formulario @add-item="adicionarItem" />
    <ListarItens class="lista" :itens="itens" @remove-item="removerItem" />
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

</style>
