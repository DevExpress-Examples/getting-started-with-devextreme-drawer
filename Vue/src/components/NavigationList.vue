<script setup lang="ts">
import { RouterLink } from 'vue-router';
import { DxList } from 'devextreme-vue/list';
import type { NavigationItem } from '../types';

const emit = defineEmits<{ navigated: [] }>();

const navigation: NavigationItem[] = [
  {
    id: 1, text: 'Inbox', icon: 'message', path: 'inbox',
  },
  {
    id: 2, text: 'Sent Mail', icon: 'check', path: 'sent-mail',
  },
  {
    id: 3, text: 'Trash', icon: 'trash', path: 'trash',
  },
  {
    id: 4, text: 'Spam', icon: 'mention', path: 'spam',
  },
];
</script>

<template>
  <DxList
    :items="navigation"
    :width="200"
    selection-mode="single"
    item-template="link"
    @selection-changed="emit('navigated')"
  >
    <!-- The item template renders a plain anchor: RouterLink rewrites the class attribute
    on navigation and removes the classes that DxList adds to the item's root element -->
    <template #link="{ data }">
      <RouterLink
        v-slot="{ href, navigate }"
        :to="`/${data.path}`"
        custom
      >
        <a
          class="navigation-link"
          :href="href"
          @click="navigate"
        >
          <i
            class="dx-icon dx-list-item-icon"
            :class="`dx-icon-${data.icon}`"
          />
          <span>{{ data.text }}</span>
        </a>
      </RouterLink>
    </template>
  </DxList>
</template>
