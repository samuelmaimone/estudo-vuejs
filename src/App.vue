<script setup>
  import Formulario from './components/Formulario.vue';
  import ListarItens from './components/ListarItens.vue';
</script>

<template>
  <div>
    <Formulario />
    <ListarItens />
  </div>
</template>

<style scoped>
  #app {
    max-width: 1280px;
    margin: 0 auto;
    padding: 2rem;
    font-weight: normal;
  }
</style>
