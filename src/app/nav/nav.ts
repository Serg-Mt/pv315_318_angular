import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-nav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './nav.html',
  styleUrl: './nav.css'
})
export class Nav {
  links = [
    { href: '/', title: 'Home' },
    { href: '/les1', title: 'les 1 - templates' },
    { href: '/les2', title: 'les2 - components io' },
  ];
}
