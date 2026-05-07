import { Routes } from '@angular/router';
import { Login } from './login/login';

export const routes: Routes = [
    { path: '', component: Login },
    { path: 'dashboard', loadComponent: () => import('./dashboard/dashboard').then(m => m.Dashboard) }
];
