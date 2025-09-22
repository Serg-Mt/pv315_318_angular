import { Routes } from '@angular/router';
import { Home } from './home/home';
import { NotFound } from './not-found/not-found';
import { Les1Tmpl } from './les1-tmpl/les1-tmpl';
import { Les2IoComp } from './les2-io-comp/les2-io-comp';
import { Les3Http } from './les3-http/les3-http';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'les1', component: Les1Tmpl },
  { path: 'les2', component: Les2IoComp },
  { path: 'les3', component: Les3Http },
  { path: '**', component: NotFound }
];
