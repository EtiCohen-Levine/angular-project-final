import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { LessonsListComponent } from './lesson-list/lesson-list.component';
import { RegisterListComponent } from './register-list/register-list.component';
import { User } from './models/user.model';

export const routes: Routes = [
  { path: '', component: LoginComponent },
 {path: 'login', component: LoginComponent },
 { path: 'lessons', component: LessonsListComponent },
 {path: 'registers', component: RegisterListComponent }
];