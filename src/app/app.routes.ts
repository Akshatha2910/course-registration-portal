import { Routes } from '@angular/router';
import { CatalogComponent } from './pages/catalog/catalog';
import { RegisterComponent } from './pages/register/register';

export const routes: Routes = [
  { path: '', component: CatalogComponent },
  { path: 'registered', component: RegisterComponent }
];
