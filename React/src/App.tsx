import { useCallback, useMemo, useState } from 'react';
import { Route, Routes, Navigate } from 'react-router-dom';
import './App.css';
import 'devextreme/dist/css/dx.fluent-next.blue.light.compact.css';
import type { ButtonTypes } from 'devextreme-react/button';
import Drawer from 'devextreme-react/drawer';
import Toolbar, { Item } from 'devextreme-react/toolbar';
import NavigationList from './components/NavigationList';
import Inbox from './views/Inbox';
import SentMail from './views/SentMail';
import Spam from './views/Spam';
import Trash from './views/Trash';

function App(): JSX.Element {
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  const menuButtonOptions = useMemo<ButtonTypes.Properties>(() => ({
    icon: 'menu',
    stylingMode: 'text',
    onClick: () => setIsDrawerOpen((opened) => !opened),
  }), []);

  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const renderNavigationList = useCallback(
    () => <NavigationList onNavigated={closeDrawer} />,
    [closeDrawer],
  );

  return (
    <div id="app-container">
      <Toolbar id="toolbar">
        <Item
          widget="dxButton"
          location="before"
          options={menuButtonOptions}
        />
      </Toolbar>

      <Drawer
        id="drawer"
        openedStateMode="overlap"
        revealMode="expand"
        height={250}
        minSize={37}
        opened={isDrawerOpen}
        render={renderNavigationList}
      >
        <div className="view">
          <Routes>
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/sent-mail" element={<SentMail />} />
            <Route path="/trash" element={<Trash />} />
            <Route path="/spam" element={<Spam />} />
            <Route path="*" element={<Navigate to="/inbox" replace />} />
          </Routes>
        </div>
      </Drawer>
    </div>
  );
}

export default App;
