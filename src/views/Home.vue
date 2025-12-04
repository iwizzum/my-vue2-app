<template>
  <v-container>
    <h1>Home</h1>
    <p>Welcome to Vue 2 + Vuetify + Spring Boot demo!</p>
    <v-btn color="primary" @click="$router.push('/users')">
      Go to Users
    </v-btn>
  </v-container>
</template>

<script>
export default {}
</script>
