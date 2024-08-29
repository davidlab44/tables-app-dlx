import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  constructor(private http: HttpClient) { }

  public login(email:string,pass:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "common",
          "method": "authenticate",
          "args": [
              "violeta",     
              email, 
              pass,
              {}
          ]
      },
      "id": 2
    };
    return this.http.post<any>('/jsonrpc', body);
  }
}