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
              "product_tmpl_id": 5,          // ID del producto principal al que pertenece la BoM (reemplazar con el ID real)
              "product_qty": 1.0,            // Cantidad del producto que se va a producir
              "type": "normal",              // Tipo de BoM: "normal" para producción, "phantom" para kits
              "bom_line_ids": [
                [
                  0, 0, {
                    "product_id": 10,        // ID del componente (reemplazar con el ID real)
                    "product_qty": 2.0       // Cantidad del componente necesario para el producto
                  }
                ],
                [
                  0, 0, {
                    "product_id": 12,        // Otro componente (reemplazar con el ID real)
                    "product_qty": 1.0       // Cantidad del componente necesario para el producto
                  }
                ]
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
}
