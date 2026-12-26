import { fireEvent, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App.tsx';

function renderApp(): HTMLElement {
  return render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  ).container;
}

test('renders the DevExtreme widget', () => {
  const container = renderApp();
  expect(container.querySelector('.dx-widget')).toBeInTheDocument();
});

test('opens the Drawer with the menu button', () => {
  const container = renderApp();
  fireEvent.click(container.querySelector('#toolbar .dx-button') as Element);
  expect(container.querySelector('#drawer')).toHaveClass('dx-drawer-opened');
});
