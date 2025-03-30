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

  public getLast24HoursPosOrders(number: number, string: string): Observable<any> {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000); // Resta 24 horas
    const formattedYesterday = yesterday.toISOString().split('T')[0] + " " + yesterday.toTimeString().split(' ')[0];
    
    const body = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          environment.db,    // Nombre de la base de datos
          number,            // ID de usuario o número de sesión
          string,            // Contraseña o token de autenticación
          "pos.order",  // Modelo a consultar
          "search_read",     // Método para buscar y leer registros
          [
            [["create_date", ">", formattedYesterday], ["state", "=", "draft"]] // Filtro por últimos 24 horas y estado draft
          ],
          {
            "fields": [] // Campos a leer (ajusta según necesidad)
          }
        ]
      },
      id: 1
    };
  
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  public getLast24HoursPosOrderLines(number: number, string: string): Observable<any> {
    const now = new Date();
    const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000); // Resta 24 horas
    const formattedYesterday = yesterday.toISOString().split('T')[0] + " " + yesterday.toTimeString().split(' ')[0];
    
    const body = {
      jsonrpc: "2.0",
      method: "call",
      params: {
        service: "object",
        method: "execute_kw",
        args: [
          environment.db,    // Nombre de la base de datos
          number,            // ID de usuario o número de sesión
          string,            // Contraseña o token de autenticación
          "pos.order.line",  // Modelo a consultar
          "search_read",     // Método para buscar y leer registros
          [
            [["create_date", ">", formattedYesterday]] // Filtro por últimos 24 horas
          ],
          {
            "fields": ["id", "order_id", "product_id", "price_unit", "qty", "int_field_1", "create_date"], // Campos a leer
          }
        ]
      },
      id: 1
    };
  
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  //uno solo
  public updatePosOrderLineState(number:number,string:string,posOrderLineId: number,qty:any): Observable<any> {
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
                      "int_field_1": qty // Update the notice field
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

}
