import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Les1Tmpl } from './les1-tmpl/les1-tmpl';
import { Nav } from './nav/nav';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Les1Tmpl, Nav],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('pv315_318_angular');
}
