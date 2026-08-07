<script setup>
  import { useRoute } from 'vue-router'

  const route = useRoute()

  const props = defineProps({
    itens: Array
  })

  const emit = defineEmits(['remove-item'])

  function tirarItem(id) {
    emit('remove-item', id)
  }

</script>

<template>
  <div>
    <h1 v-if="route.params.id == null">Itens cadastrados</h1>
    <h1 v-else>Visualizar - item {{ route.params.id }}</h1>
    <table>
      <tr>
        <th>Id</th>
        <th>Nome</th>
        <th>Preco</th>
        <th>Data</th>
        <th>Categoria</th>
        <th>Status</th>
        <th>Descricao</th>
        <th>Ação</th>
      </tr>
      <tr v-for="item in props.itens" :key="item.id">
        <td> {{ item.id }}</td>
        <td> {{ item.nome }}</td>
        <td> R${{ item.preco }}</td>
        <td> {{ item.data ? item.data.split('-').reverse().join('/') : '---' }}</td>
        <td> {{ item.categoria }}</td>
        <td> {{ item.status }}</td>
        <td> {{ item.desc }}</td>
        <td>
          <i type="button" class="material-icons" @click="tirarItem(item.id)">delete</i>

          <RouterLink :to="`/editar/${item.id}`">
            <i class="material-icons">edit</i>
          </RouterLink>

          <RouterLink v-if="route.params.id == null" :to="`/visualizar/${item.id}`">
            <i class="material-icons">visibility</i>
          </RouterLink>
        </td>
      </tr>
    </table>
  </div>
</template>

<style scoped>
div {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif
}

h1 {
  color: rgb(74, 123, 126);
}

table, td, th {
  border-bottom: 1px solid #ddd;
  padding: 10px;
}

th {
  background-color: rgb(74, 123, 126);
  color: white;
}

table {
  border-collapse: collapse;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}

i {
  background-color: rgb(74, 123, 126);
  color: white;
  padding: 10px 20px;
  margin: 5px;
  border: none;
  border-radius: 3px;
  font-size: 20px;
  cursor: pointer;
}
</style>