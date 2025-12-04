import Vue from "vue";
import { appConfig } from "@/assets/scripts/js/AppConfig";

export default {
  getAll() {
    return Vue.api.get(appConfig.API_URL.USERS);
  },
  getById(id) {
    return Vue.api.get(`${appConfig.API_URL.USERS}/${id}`);
  },
  create(user) {
    return Vue.api.post(appConfig.API_URL.USERS, user);
  },
  update(id, user) {
    return Vue.api.put(`${appConfig.API_URL.USERS}/${id}`, user);
  },
  delete(id) {
    return Vue.api.delete(`${appConfig.API_URL.USERS}/${id}`);
  },
}
