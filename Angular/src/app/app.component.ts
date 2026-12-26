import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DxDrawerModule, DxListModule, DxToolbarModule } from 'devextreme-angular';
import type { DxButtonTypes } from 'devextreme-angular/ui/button';
import type { NavigationItem } from './app.types';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  imports: [
    RouterLink,
    RouterOutlet,
    DxDrawerModule,
    DxListModule,
    DxToolbarModule,
  ],
})
export class AppComponent {
  navigation: NavigationItem[] = [
    { id: 1, text: 'Inbox', icon: 'message', path: 'inbox' },
    { id: 2, text: 'Sent Mail', icon: 'check', path: 'sent-mail' },
    { id: 3, text: 'Trash', icon: 'trash', path: 'trash' },
    { id: 4, text: 'Spam', icon: 'mention', path: 'spam' },
  ];

  isDrawerOpen = signal(false);

  menuButtonOptions: DxButtonTypes.Properties = {
    icon: 'menu',
    stylingMode: 'text',
    onClick: () => {
      this.isDrawerOpen.update((opened) => !opened);
    },
  };
}
