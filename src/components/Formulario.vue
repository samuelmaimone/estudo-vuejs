<script setup>
import { ref } from 'vue'

const nome = ref("")
const preco = ref("")
const erroNome = ref("")
const erroPreco = ref("")

const emit = defineEmits([
    "add-item"
])

function criarItem() {
    erroNome.value = ""
    erroPreco.value = ""

    const novoItem = {
        nome: nome.value,
        preco: Number(preco.value)
    }

    emit("add-item", novoItem)

    nome.value = ""
    preco.value = ""
}


</script>

<template>
    <div id="form">
        <h1>Cadastro de itens</h1>
        <form id="item-form" @submit.prevent="criarItem">
            <div class="input-container">
                <label for="nome">Item: </label>
                <input type="text" id="nome" name="nome" v-model="nome" placeholder="Nome do item" required>
            </div>
            <div class="input-container">
                <label for="preco">Preco: </label>
                <input type="number" step="0.01" min="0.01" id="preco" name="preco" v-model="preco" placeholder="R$"
                    required>
            </div>
            <input id="submit" type="submit">
        </form>
    </div>
</template>

<style>
#form {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    border-bottom: 4px solid rgba(74, 123, 126, 0.63);
    max-width: 400px;
}

h1 {
    color: rgb(74, 123, 126);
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

.input-container input {
    font-size: 15px;
    border-radius: 3px;
    border-width: 1px;
    padding: 5px;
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