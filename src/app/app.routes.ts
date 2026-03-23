import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { DashboardComponent } from './dashboard/dashboard';
import { UserFormComponent } from './user-form/user-form';
import { WeatherComponent } from './components/weather/weather';
import { UserComponent } from './components/user/user';
export const routes: Routes = [

  { path: '', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'user-form', component: UserFormComponent },
  { path: 'weather',component: WeatherComponent},
  {path: 'users',component: UserComponent}
];

