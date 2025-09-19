import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Les1Tmpl } from './les1-tmpl/les1-tmpl';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'les1', component: Les1Tmpl },
  { path: '**', component: NotFound }
];
