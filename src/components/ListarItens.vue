<script setup>
  const props = defineProps({
    itens: Array
  })

  const emit = defineEmits([
    "remove-item"
  ])

  function tirarItem(id) {
    emit("remove-item", id)
  }

</script>

<template>
  <div>
    <h1>Itens cadastrados</h1>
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
          <button type="button" @click="tirarItem(item.id)">Remover</button>
          <RouterLink :to="`/editar/${item.id}`">
              <button>Editar</button>
          </RouterLink>
          <button type="button" @click="tirarItem(item.id)">Visualizar</button>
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

button {
  background-color: rgb(214, 13, 13);
  color: white;
  padding: 5px 10px;
  border: none;
  border-radius: 3px;
  font-size: 15px;
  cursor: pointer;
}
</style>