import { Component, inject, OnInit } from '@angular/core';
import { User, JsphUsers } from '../jsph-users';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';


@Component({
  // selector: 'app-les3-http',
  imports: [AsyncPipe],
  templateUrl: './les3-http.html',
  styleUrl: './les3-http.css'
})
export class Les3Http implements OnInit {
  users!: Observable<User[]>
  private serv = inject(JsphUsers)

  ngOnInit() {
    this.users = this.serv.getAllUsers();
  }


}
