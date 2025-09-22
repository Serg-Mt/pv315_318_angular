import { Component, OnInit } from '@angular/core';
import { User, JsphUsers } from '../jsph-users';


@Component({
  // selector: 'app-les3-http',
  imports: [],
  templateUrl: './les3-http.html',
  styleUrl: './les3-http.css'
})
export class Les3Http implements OnInit {
  users: User[] = [];
  constructor(private serv: JsphUsers) { }

  ngOnInit() {
    this.serv.getAllUsers()
      .subscribe(data => this.users = data);
  }


}
