import { Routes } from '@angular/router';
import { LayoutComponent } from './dashboard/layout/layout.component';
import { NotesComponent } from './dashboard/notes/notes.component';
import { ArchiveComponent } from './dashboard/archive/archive.component';
import { TrashComponent } from './dashboard/trash/trash.component';
import { authGuard } from './core/guards/auth.guard';
import { authRoutes } from './auth/auth.routes';

export const routes: Routes = [
  ...authRoutes,

  {
    path: 'dashboard',
    component: LayoutComponent,
    canActivate: [authGuard],
    children: [
      { path: 'notes', component: NotesComponent },
      { path: 'archive', component: ArchiveComponent },
      { path: 'trash', component: TrashComponent },
      { path: '', redirectTo: 'notes', pathMatch: 'full' }
    ]
  },

   
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];
