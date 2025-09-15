import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { IconDetailComponent } from './icon-detail/icon-detail.component';
import { AuthComponent } from './auth/auth.component';
import { DashboardComponent } from './dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'icon/:id', component: IconDetailComponent },
  { path: 'auth', component: AuthComponent },
  { path: 'dashboard', component: DashboardComponent }
];
