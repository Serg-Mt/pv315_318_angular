import { Component, OnInit } from '@angular/core';
import { HttpClient } from "@angular/common/http";

export interface User {
  id: number;
  name: string;
  email: string;
}


@Component({
  // selector: 'app-les3-http',
  imports: [],
  templateUrl: './les3-http.html',
  styleUrl: './les3-http.css'
})
export class Les3Http implements OnInit {
  users: User[] = [];
  constructor(private http: HttpClient) {
    // this.http = http;
  }
  ngOnInit() {
    this.http
      .get<User[]>('https://jsonplaceholder.typicode.com/users/')
      .subscribe(data => this.users = data);
  }


}
