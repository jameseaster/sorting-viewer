// Vue
import { createApp } from "vue";
import "./assets/main.css";

// PrimeVue
import PrimeVue from "primevue/config";
import Aura from "@primevue/themes/aura";
import "primeicons/primeicons.css";
import ToastService from "primevue/toastservice";

// App Component
import App from "./App.vue";

// PrimeVue Components
import Toast from "primevue/toast";
import Slider from "primevue/slider";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import Select from "primevue/select";

// Create App
const app = createApp(App);
app.use(PrimeVue, {
  theme: {
    preset: Aura,
    options: {
      // Dark mode is enabled by toggling a ".dark" class on the root element.
      darkModeSelector: ".dark",
    },
  },
});
app.use(ToastService);

app.component("Toast", Toast);
app.component("Button", Button);
app.component("Slider", Slider);
app.component("Dialog", Dialog);
app.component("Select", Select);

app.mount("#app");
