<template>
  <v-container>
    <h2 class="mb-4">User Management</h2>

    <!-- Form thêm user -->
    <v-form ref="form" v-model="valid" lazy-validation>
      <v-text-field
        label="Name"
        v-model="newUser.name"
        :rules="[v => !!v || 'Name is required']"
        required
      ></v-text-field>

      <v-text-field
        label="Email"
        v-model="newUser.email"
        :rules="[v => !!v || 'Email is required']"
        required
      ></v-text-field>

      <v-btn color="primary" class="mb-4" @click="addUser">Add User</v-btn>
    </v-form>

    <!-- Bảng user -->
    <v-data-table
      :headers="headers"
      :items="users"
      :item-per-page="5"
      class="elevation-1"
    >
      <template slot="item.actions" slot-scope="{ item }">
        <v-btn icon small color="blue" @click="editUser(item)">
          <v-icon small>mdi-pencil</v-icon>
        </v-btn>
        <v-btn icon small color="red" @click="deleteUser(item.id)">
          <v-icon small>mdi-delete</v-icon>
        </v-btn>
      </template>
    </v-data-table>


    <!-- Dialog chỉnh sửa -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card>
        <v-card-title>Edit User</v-card-title>
        <v-card-text>
          <v-text-field v-model="editUserData.name" label="Name" />
          <v-text-field v-model="editUserData.email" label="Email" />
        </v-card-text>
        <v-card-actions>
          <v-btn color="primary" @click="updateUser">Save</v-btn>
          <v-btn text @click="dialog = false">Cancel</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import UserService from "../services/UserService";

export default {
  data() {
    return {
      users: [],
      headers: [
        { text: "ID", value: "id" },
        { text: "Name", value: "name" },
        { text: "Email", value: "email" },
        { text: "Actions", value: "actions", sortable: false },
      ],
      newUser: { name: "", email: "" },
      valid: true,
      dialog: false,
      editUserData: {},
    };
  },
  methods: {
    async fetchUsers() {
      const res = await UserService.getAll();
      this.users = res;
    },
    async addUser() {
      if (!this.newUser.name || !this.newUser.email) return;
      await UserService.create(this.newUser);
      this.newUser = { name: "", email: "" };
      this.fetchUsers();
    },
    editUser(user) {
      this.editUserData = { ...user };
      this.dialog = true;
    },
    async updateUser() {
      await UserService.update(this.editUserData.id, this.editUserData);
      this.dialog = false;
      this.fetchUsers();
    },
    async deleteUser(id) {
      if (confirm("Are you sure you want to delete this user?")) {
        await UserService.delete(id);
        this.fetchUsers();
      }
    },
  },
  mounted() {
    this.fetchUsers();
  },
};
</script>

<style scoped>
.v-container {
  max-width: 800px;
}
</style>
