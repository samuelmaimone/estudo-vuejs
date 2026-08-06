<script setup>

    import Formulario from '../components/Formulario.vue';
    const props = defineProps({
        adicionarItem: Function
    })

</script>

<template>
  <div>
    <Formulario
        @add-item="props.adicionarItem"
    />
  </div>
</template>

<style scoped>

</style>
