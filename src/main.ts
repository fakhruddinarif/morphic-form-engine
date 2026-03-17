import { createApp } from "vue";
import { createPinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import "remixicon/fonts/remixicon.css";
import App from "./App.vue";
import router from "./router-app";
import "./style.css";

const pinia = createPinia();
pinia.use(piniaPluginPersistedstate); // Aktifkan persistence untuk sessionStorage

const app = createApp(App);

app.use(pinia);
app.use(router);

app.mount("#app");
