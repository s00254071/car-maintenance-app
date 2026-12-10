import { Routes } from '@angular/router';
import { CarList } from './features/cars/pages/car-list/car-list';
import { CarDetails } from './features/cars/pages/car-details/car-details';
import { CarForm } from './features/cars/pages/car-form/car-form';
import { MaintenanceList } from './features/maintenance/pages/maintenance-list/maintenance-list';
import { MaintenanceDetails } from './features/maintenance/pages/maintenance-details/maintenance-details';
import { MaintenanceForm } from './features/maintenance/pages/maintenance-form/maintenance-form';
import { Register } from './features/auth/pages/register/register';
import { Login } from './features/auth/pages/login/login';
import { authGuard } from './core/auth/auth-guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'cars',
    pathMatch: 'full'
  },
  {
    path: 'cars',
    component: CarList
  },
  {
    path: 'cars/new',
    component: CarForm,
    canActivate: [authGuard]
  },
  {
    path: 'cars/:id/edit',
    component: CarForm,
    canActivate: [authGuard]
  },
  {
    path: 'cars/:id',
    component: CarDetails
  },
  {
    path: 'maintenance',
    component: MaintenanceList
  },
  {
    path: 'maintenance/new',
    component: MaintenanceForm,
    canActivate: [authGuard]
  },
  {
    path: 'maintenance/:id/edit',
    component: MaintenanceForm,
    canActivate: [authGuard]
  },
  {
    path: 'maintenance/:id',
    component: MaintenanceDetails
  },
  {
    path: 'register',
    component: Register
  },
  {
    path: 'login',
    component: Login
  },
];