import { describe, it, expect } from "vitest";
import { mount } from "@vue/test-utils";
import PrimeVue from "primevue/config";
import Aura from "@primevue/themes/aura";
import ToastService from "primevue/toastservice";
import Toast from "primevue/toast";
import Slider from "primevue/slider";
import Button from "primevue/button";
import Dialog from "primevue/dialog";
import Select from "primevue/select";
import App from "./App.vue";

describe("App", () => {
  it("mounts and renders the title and controls", () => {
    const wrapper = mount(App, {
      global: {
        plugins: [[PrimeVue, { theme: { preset: Aura } }], ToastService],
        components: { Toast, Slider, Button, Dialog, Select },
      },
    });

    expect(wrapper.text()).toContain("Sorting Viewer");
    expect(wrapper.find(".dropdown").exists()).toBe(true);
    expect(wrapper.find("button .pi-play").exists()).toBe(true);

    wrapper.unmount();
  });
});
