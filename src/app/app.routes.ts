import { Routes } from '@angular/router';
import { MainLayout } from './components/layout/main-layout/main-layout';
import { authGuard } from './guards/auth-guard';
import { guestGuard } from './guards/guest-guard';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { List } from './components/list/list';
import { NotFound } from './components/not-found/not-found';
import { TaskForm } from './components/task-form/task-form';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [guestGuard],
    component : Login
  },
  {
    path: 'signup',
    canActivate: [guestGuard],
    component: Signup
  },
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
      {
        path: 'home',
        component: Home,
      },
      {
        path: 'about',
        loadComponent: () => import('./components/about/about').then(m => m.About),
      },
      {
        path: 'add',
        component: TaskForm,
        canActivate: [authGuard],
      },
      {
        path: 'list',
        component: List,
        canActivate: [authGuard],
      },
    ],
  },
  {
    path: '**',
    component: NotFound
  },
];
