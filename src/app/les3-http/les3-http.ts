import { Component, inject, OnInit } from '@angular/core';
import { JsphUsers } from '../jsph-users';
import { AsyncPipe } from '@angular/common';


@Component({
  // selector: 'app-les3-http',
  imports: [AsyncPipe],
  templateUrl: './les3-http.html',
  styleUrl: './les3-http.css'
})
export class Les3Http implements OnInit {
  users!: ReturnType<JsphUsers['getAllUsers']>;
  private serv = inject(JsphUsers)

  ngOnInit() {
    this.users = this.serv.getAllUsers();
  }

}
