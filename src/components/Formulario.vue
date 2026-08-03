<template>
    <div>
        <h1>Cadastro de itens</h1>
        <form id="item-form" @submit="criarItem">
            <div class="input-container">
                <label for="nome">Item: </label>
                <input type="text" id="nome" name="nome" v-model="nome" placeholder="Nome do item">
            </div>
            <div class="input-container">
                <label for="preco">Preco: </label>
                <input type="number" step="0.01" min="0" id="preco" name="preco" v-model="preco" placeholder="R$">
            </div>
            <input type="submit">
        </form>
    </div>
</template>

<script setup>

</script>

<style>
    #item-form {
        max-width: 400px;
    }

    .input-container {
        display: flex;
        flex-direction: column;
        margin-bottom: 20px;
    }
</style>