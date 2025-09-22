import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

export interface User {
  id: number;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class JsphUsers {
  constructor(private http: HttpClient) { }

  getAllUsers() {
    return this.http
      .get<User[]>('https://jsonplaceholder.typicode.com/users/' + '?' + Math.random())
  }

}
