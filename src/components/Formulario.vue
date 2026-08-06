<script setup>
import { ref } from 'vue'

const props = defineProps({
    item: Object
})

const nome = ref(props.item ? props.item.nome : "")
const preco = ref(props.item ? props.item.preco : "")
const data = ref(props.item ? props.item.data : "")
const categoria = ref(props.item ? props.item.categoria : "")
const stat = ref(props.item ? props.item.status : "")
const desc = ref(props.item ? props.item.desc : "")

const emit = defineEmits([
    "add-item",
    "edit-item"
])

function criarItem() {

    const novoItem = {
        id: props.item ? props.item.id : null,
        nome: nome.value,
        preco: Number(preco.value),
        data: data.value,
        categoria: categoria.value,
        status: stat.value,
        desc: desc.value
    }

    if (props.item) {
        emit("edit-item", novoItem)
    } else {
        emit("add-item", novoItem)

        nome.value = ""
        preco.value = ""
        data.value = ""
        categoria.value = ""
        stat.value = ""
        desc.value = ""
    }
}
</script>

<template>
    <h1>{{ props.item ? "Editar Item" : "Cadastro de Itens" }}</h1>

    <div id="form">
        <form id="item-form" @submit.prevent="criarItem">

            <div class="input-container">
                <label for="nome">Item:</label>
                <input
                    type="text"
                    id="nome"
                    v-model="nome"
                    placeholder="Nome do item"
                    required
                >
            </div>

            <div class="input-container">
                <label for="preco">Preço:</label>
                <input
                    type="number"
                    id="preco"
                    step="0.01"
                    min="0.01"
                    v-model="preco"
                    placeholder="R$"
                    required
                >
            </div>

            <div class="input-container">
                <label for="data">Data:</label>
                <input
                    type="date"
                    id="data"
                    v-model="data"
                >
            </div>

            <div class="input-container">
                <label for="categoria">Categoria:</label>

                <select
                    id="categoria"
                    v-model="categoria"
                >
                    <option disabled value="">Selecione...</option>
                    <option value="eletro">Eletrônicos</option>
                    <option value="esc">Escritório</option>
                    <option value="serv">Serviços</option>
                    <option value="outros">Outros</option>
                </select>

            </div>

            <div class="input-container">
                <label for="stat">Status:</label>

                <select
                    id="stat"
                    v-model="stat"
                >
                    <option disabled value="">Selecione...</option>
                    <option value="ativo">Ativo</option>
                    <option value="inativo">Inativo</option>
                </select>

            </div>

            <div class="input-container">
                <label for="desc">Descrição:</label>

                <textarea
                    id="desc"
                    v-model="desc"
                    placeholder="Descreva o item"
                ></textarea>

            </div>

            <input
                id="submit"
                type="submit"
                :value="props.item ? 'Salvar Alterações' : 'Cadastrar'"
            >

        </form>
    </div>
</template>

<style scoped>
h1 {
    color: rgb(74, 123, 126);
}

#form {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    max-width: 400px;
}

#item-form {
    max-width: 275px;
}

.input-container {
    color: rgb(74, 123, 126);
    font-size: 20px;
    font-weight: bold;
    display: flex;
    flex-direction: column;
    margin-bottom: 10px;
}

.input-container input,
.input-container select,
.input-container textarea {
    font-size: 15px;
    border-radius: 3px;
    border: 1px solid #ccc;
    padding: 5px;
}

textarea {
    resize: vertical;
    min-height: 80px;
}

input[type="submit"] {
    background-color: rgb(74, 123, 126);
    color: white;
    padding: 5px 10px;
    border: none;
    border-radius: 3px;
    font-size: 16px;
    cursor: pointer;
    margin-bottom: 30px;
}

input[type="submit"]:hover {
    background-color: rgb(62, 103, 105);
}
</style>