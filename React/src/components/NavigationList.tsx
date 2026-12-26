import { useCallback } from 'react';
import { Link } from 'react-router-dom';
import List from 'devextreme-react/list';
import type { NavigationItem } from '../types';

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

interface NavigationListProps {
  onNavigated: () => void;
}

function NavigationList({ onNavigated }: NavigationListProps): JSX.Element {
  const renderItem = useCallback((item: NavigationItem) => (
    <Link className="navigation-link" to={`/${item.path}`}>
      <i className={`dx-icon dx-list-item-icon dx-icon-${item.icon}`} />
      <span>{item.text}</span>
    </Link>
  ), []);

  return (
    <List
      items={navigation}
      width={200}
      selectionMode="single"
      onSelectionChanged={onNavigated}
      itemRender={renderItem}
    />
  );
}

export default NavigationList;
