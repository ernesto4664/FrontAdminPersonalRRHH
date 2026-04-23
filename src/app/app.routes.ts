import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { AdminComponent } from './components/admin/admin.component';
import { AdminGuard } from './guards/admin.guard';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { ListUsersComponent } from '../app/components/admin/gestion-usuarios/list-users.component';
import { AddUserComponent } from '../app/components/admin/gestion-usuarios/add-user.component';
import { EditUserComponent } from '../app/components/admin/gestion-usuarios/edit-user.component';

export const routes: Routes = [
  { path: 'reset-password', component: ResetPasswordComponent },
  { path: 'register', component: RegisterComponent }, // Ruta para registro
  { path: '', component: HomeComponent }, // Página principal
  { path: 'login', component: LoginComponent }, // Login
  {
    path: 'admin',
    component: AdminComponent,
    canActivate: [AdminGuard],
    children: [
      { path: 'list-users', component: ListUsersComponent },
      { path: 'add-user', component: AddUserComponent },
      { path: 'edit-user/:id', component: EditUserComponent },
    ],
  },
  { path: '**', redirectTo: '' }, // Ruta inválida redirige al home
];
