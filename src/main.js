import Vue from 'vue'
import App from './App.vue'
import router from './router'
import Vuetify from 'vuetify'
import 'vuetify/dist/vuetify.min.css'
import axios from 'axios'
import ApiPlugin from "./api/ApiPlugin";

Vue.config.productionTip = false

Vue.prototype.$axios = axios
Vue.use(Vuetify)
Vue.use(ApiPlugin);

new Vue({
  router,
  vuetify: new Vuetify(),
  render: h => h(App)
}).$mount('#app')
