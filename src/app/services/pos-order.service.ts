import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductData } from '../interfaces/opportunity';
import { environment } from '../../environments/environment';
import { Patient } from '../interfaces/patient';
import { SaleOrderDraft } from '../interfaces/sale-order';

@Injectable({
  providedIn: 'root'
})
export class PosOrderService {

  private API_URL = environment.apiHost;
  private db = environment.apiHost;

  constructor(private http: HttpClient) { }

  public getDrafts(number:number,string:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          number,
          string,
          "pos.order",
          "search_read",
          [[["state", "=", "draft"]]],
          {"fields": []}
        ]
      },
      "id": 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  public getPosOrderLines(number:number,string:string,orderLineIds: number[]): Observable<any> {
    const body = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          environment.db,
          number,
          string,
          "pos.order.line",
          "read",
          orderLineIds,
          {"fields": []}
        ]
      },
      id: 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }


  public getTodayPosOrderLines(number:number,string:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              environment.db,
              number,
              string,
              "pos.order.line",
              "search_read",
              [[], []],
              {}
          ]
      },
      "id": 1
    };
    return this.http.post<any>(this.API_URL, body);
  }

  //uno solo
  public updatePosOrderLineState(number:number,string:string,posOrderLineId: number): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              environment.db,   // Replace with your database name
              number,            // Replace with your user ID
              string,            // Replace with your password
              "pos.order.line",  // Odoo model for pos.order.line
              "write",           // Method to update the record
              [
                posOrderLineId,      // Replace with the actual IDs returned from the search
                  {
                      "bool_field_1": true // Update the notice field
                  }
              ]
          ]
      },
      "id": 1
    };
    console.log("body",body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  //varios
  public updatePosOrderLinesState(number:number,string:string,posOrderLineIds: number[]): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              environment.db,   // Replace with your database name
              number,            // Replace with your user ID
              string,            // Replace with your password
              "pos.order.line",  // Odoo model for pos.order.line
              "write",           // Method to update the record
              [
                posOrderLineIds,      // Replace with the actual IDs returned from the search
                  {
                      "bool_field_1": true // Update the notice field
                  }
              ]
          ]
      },
      "id": 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }



  



}
