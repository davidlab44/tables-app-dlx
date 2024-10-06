import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MrpBomService {

  private API_URL = environment.apiHost;

  constructor(private http: HttpClient) { }
  
  public createMrpBom(number:number,string:string,mrpbom:any,mrpbomLine: any): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "violet",         // Reemplaza con tu base de datos
          number,           // Reemplaza con tu ID de usuario
          string,           // Reemplaza con tu contraseña
          "mrp.bom",        // Modelo de Odoo para listas de materiales (Bill of Materials)
          "create",         // Método para crear la lista de materiales
          [
            {
              "product_tmpl_id": 39,          // ID del producto principal al que pertenece la BoM (reemplazar con el ID real)
              "product_qty": 1.0,            // Cantidad del producto que se va a producir
              "type": "d",              // Tipo de BoM: "normal" para producción, "phantom" para kits
              "bom_line_ids": [
                [0, 0, {                          // Crear una línea de BOM
                  "product_id": mrpbomLine.product_id,   // ID del material
                  "product_qty": 1,      // Cantidad del material
                  "product_uom_id": 10      // ID de la unidad de medida
                }],
                [0, 0, {                          // Otra línea de BOM (opcional)
                  "product_id": mrpbomLine.product_id,  // ID de otro material
                  "product_qty": 1,     // Cantidad del otro material
                  "product_uom_id": 8     // ID de la unidad de medida del otro material
                }]
              ]
            }
          ]
        ]
      },
      "id": 1
    };
    //console.log('oportunidad que se creara dvd: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }



  //##############################
  //mrp bom line
  //##############################
  // public addSaleOrderLine(number: number, string: string,saleOrderLine:any): Observable<any> {
  //   const body = {
  //     jsonrpc: "2.0",
  //     method: "call",
  //     params: {
  //       service: "object",
  //       method: "execute_kw",
  //       args: [
  //         environment.db,
  //         number,
  //         string,
  //         "sale.order.line",
  //         "create",
  //         [
  //           {
  //             "order_id": saleOrderLine.order_id,              // Replace with the actual Sale Order ID
  //             "product_id": saleOrderLine.product_id,            // Replace with the actual Product ID
  //             "product_uom_qty": saleOrderLine.product_uom_qty,       // Quantity of the product
  //             "price_unit": 100.00,       // Price per unit
  //             "discount": 10              // Discount (percentage)
  //           }
  //         ]
  //       ]
  //     },
  //     id: 1
  //   };
  //   const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  //   return this.http.post(this.API_URL, body, { headers });
  // }

  public getMrpBomLines(number:number,string:string,): Observable<any> {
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
          "mrp.bom.line",
          "search_read",
          [[]],
          {"fields": ["id", "product_id"]}
        ]
      },
      id: 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }


}
