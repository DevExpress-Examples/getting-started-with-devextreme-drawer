import type { Routes } from '@angular/router';
import { InboxComponent } from './views/inbox.component';
import { SentMailComponent } from './views/sent-mail.component';
import { SpamComponent } from './views/spam.component';
import { TrashComponent } from './views/trash.component';

export const routes: Routes = [
  { path: '', redirectTo: 'inbox', pathMatch: 'full' },
  { path: 'inbox', component: InboxComponent },
  { path: 'sent-mail', component: SentMailComponent },
  { path: 'trash', component: TrashComponent },
  { path: 'spam', component: SpamComponent },
];
