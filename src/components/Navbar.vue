<script setup>

</script>

<template>
    <div id="nav">
        <router-link to="/">Home</router-link>
        <router-link to="/cadastro">Cadastrar</router-link>
    </div>
</template>

<style scoped>
    #nav {
        background-color: rgb(74, 123, 126);
        display: flex;
        justify-content: flex-start;
        align-items: center;
        padding: 10px;
        border-bottom: 4px solid rgb(95, 160, 163);
    }

    #nav a {
        color: white;
        margin: 12px;
        text-decoration: none;
    }

    #nav a:hover{
        color: rgb(170, 251, 255)
    }
</style>

