import { describe, it, expect } from 'vitest';

import { mount, type VueWrapper } from '@vue/test-utils';
import { createRouter, createMemoryHistory } from 'vue-router';
import App from '../../App.vue';
import { routes } from '../../router';

async function mountApp(): Promise<VueWrapper> {
  const router = createRouter({ history: createMemoryHistory(), routes });

  await router.push('/');

  return mount(App, { global: { plugins: [router] } });
}

describe('App', () => {
  it('renders the Inbox view by default', async () => {
    const wrapper = await mountApp();
    expect(wrapper.find('.view').text()).toContain('Inbox');
  });

  it('renders the DevExtreme widget', async () => {
    const wrapper = await mountApp();
    expect(wrapper.find('.dx-widget').exists()).toBe(true);
  });

  it('opens the Drawer with the menu button', async () => {
    const wrapper = await mountApp();
    await wrapper.find('#toolbar .dx-button').trigger('click');
    expect(wrapper.find('#drawer').classes()).toContain('dx-drawer-opened');
  });
});
