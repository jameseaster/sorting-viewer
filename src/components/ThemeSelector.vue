<template>
  <Button
    text
    rounded
    :icon="icon"
    class="theme-icon"
    style="margin-left: auto"
    @click="toggleTheme"
  />
</template>

<script setup lang="ts">
// Imports
import { ref } from "vue";
import { THEMES } from "@/utils/constants";

// State: the app starts in light mode with no ".dark" class on the root.
const isDark = ref(false);
const icon = ref(THEMES.LIGHT.icon);

// PrimeVue's darkModeSelector watches for a ".dark" class on the root element,
// so toggling that class is all it takes to flip the whole UI theme.
const toggleTheme = () => {
  isDark.value = !isDark.value;
  document.documentElement.classList.toggle("dark", isDark.value);
  icon.value = isDark.value ? THEMES.DARK.icon : THEMES.LIGHT.icon;
};
</script>

<style>
.theme-icon {
  margin: 8px;
}
</style>
