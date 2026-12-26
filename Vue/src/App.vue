<script setup lang="ts">
import { ref } from 'vue';
import { RouterView } from 'vue-router';
import 'devextreme/dist/css/dx.fluent-next.blue.light.compact.css';
import type { DxButtonTypes } from 'devextreme-vue/button';
import { DxDrawer } from 'devextreme-vue/drawer';
import { DxToolbar, DxItem } from 'devextreme-vue/toolbar';
import NavigationList from './components/NavigationList.vue';

const isDrawerOpen = ref<boolean>(false);

const menuButtonOptions: DxButtonTypes.Properties = {
  icon: 'menu',
  stylingMode: 'text',
  onClick: () => {
    isDrawerOpen.value = !isDrawerOpen.value;
  },
};
</script>

<template>
  <div id="app-container">
    <DxToolbar id="toolbar">
      <DxItem
        widget="dxButton"
        location="before"
        :options="menuButtonOptions"
      />
    </DxToolbar>

    <DxDrawer
      id="drawer"
      v-model:opened="isDrawerOpen"
      template="navigation"
      opened-state-mode="overlap"
      reveal-mode="expand"
      :height="250"
      :min-size="37"
    >
      <template #navigation>
        <NavigationList @navigated="isDrawerOpen = false"/>
      </template>
      <div class="view">
        <RouterView/>
      </div>
    </DxDrawer>
  </div>
</template>

<style>
#app-container {
  width: 900px;
  margin: 50px auto;
}

#toolbar {
  padding: 5px 0;
  background-color: rgb(191 191 191 / 15%);
}

.view {
  padding: 10px;
}

#drawer .dx-overlay-content {
  background-color: lightgray;
}

.dx-list-item .navigation-link {
  display: flex;
  align-items: center;
  color: inherit;
  text-decoration: none;
}

.navigation-link .dx-list-item-icon {
  margin-right: 16px;
}
</style>
