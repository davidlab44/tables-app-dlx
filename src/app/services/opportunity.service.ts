import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OpportunityService {

  constructor(private http: HttpClient) { }
  public getUsers(): Observable<any> {
    
    /*
    const body = {
      jsonrpc: '2.0',
      method: 'call',
      params: {
        service: 'object',
        method: 'execute_kw',
        args: [
          'violeta',       
          2,
          'LAfacil123-.-',
          'res.partner',
          'search_read',
          [[], ['name', 'email']],
          {}
        ]
      },
      id: 1
    };
    */
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              "violeta",
              2,
              "LAfacil123-.-",
              "product.product",
              "search_read",
              [[], ["name", "default_code", "list_price", "qty_available", "image_1920", "create_uid"]],
              {}
          ]
      },
      "id": 1
    };

  //   const body = {
  //     "jsonrpc": "2.0",
  //     "method": "call",
  //     "params": {
  //         "service": "object",
  //         "method": "execute_kw",
  //         "args": [
  //             "violeta",
  //             2,
  //             "LAfacil123-.-",
  //             "product.product",
  //             "search_read",
  //             [[], ["name", "default_code", "list_price", "qty_available", "image_1920", "create_uid", "create_uid.name", "create_uid.image_1920"]],
  //             {}
  //         ]
  //     },
  //     "id": 1
  // };
  

    return this.http.post<any>('/jsonrpc', body);
  }
}