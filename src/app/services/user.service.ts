import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})

export class UserService {

  constructor(private http: HttpClient) { }

  public fetchUserData(id:number,p:string): Observable<any> {
    console.log("id: ",id)
    console.log("p: ",p)
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              "violeta",
              id,
              p,
              "res.users",
              "search_read",
              [[["id", "=", id]], ["login", "email", "name", "im_hr", "have_a_workspace"]],
              {}
          ]
      },
      "id": 2
  };
    return this.http.post<any>('/jsonrpc', body);
  }

}
