import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-les1-tmpl',
  imports: [FormsModule, CommonModule],
  templateUrl: './les1-tmpl.html',
  styleUrl: './les1-tmpl.css'
})
export class Les1Tmpl {
  public s = signal('-start-');
  val = '-default-val-';
  num = 123;
  increment() {
    this.num++;
  }
  condition = false;
  toggleCondition() {
    this.condition = !this.condition;
  }
  items = ['Tom', 'Bob', 'Sam', 'Bill'];
  today = new Date;
  PI = Math.PI;


}
