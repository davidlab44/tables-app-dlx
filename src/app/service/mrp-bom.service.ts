import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { SaleOrderDraft } from '../interfaces/sale-order';

// import { HttpClient } from '@angular/common/http';
// import { Injectable } from '@angular/core';
// import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MrpBomService {

  private API_URL = environment.apiHost;

  constructor(private http: HttpClient) { }
  
  // public createMrpBom(number:number,string:string,productId:number,cant:number,mrpbomLines: any,draft:SaleOrderDraft): Observable<any> {
  //   const body = {
  //     "jsonrpc": "2.0",
  //     "method": "call",
  //     "params": {
  //       "service": "object",
  //       "method": "execute_kw",
  //       "args": [
  //         environment.db,   // Reemplaza con tu base de datos
  //         2,           // Reemplaza con tu ID de usuario
  //         "LAfacil123-.-",           // Reemplaza con tu contraseña
  //         "mrp.bom",        // Modelo de Odoo para listas de materiales (Bill of Materials)
  //         "create",         // Método para crear la lista de materiales
  //         [
  //           {
  //             "product_tmpl_id": 39,          // ID del producto principal al que pertenece la BoM (reemplazar con el ID real)
  //             "product_qty": 1.0,            // Cantidad del producto que se va a producir
  //             "type": "normal",              // Tipo de BoM: "normal" para producción, "phantom" para kits
  //             "bool_field_1": false,      // false para mrpBom draft state
  //             "int_field_1": draft.id,              // Tipo de BoM: "normal" para producción, "phantom" para kits
  //             // "bom_line_ids": [
  //             //   [0, 0, {                          // Crear una línea de BOM
  //             //     "product_id": mrpbomLine.product_id,   // ID del material
  //             //     "product_qty": 1,      // Cantidad del material
  //             //     "product_uom_id": 10      // ID de la unidad de medida
  //             //   }],
  //             //   [0, 0, {                          // Otra línea de BOM (opcional)
  //             //     "product_id": mrpbomLine.product_id,  // ID de otro material
  //             //     "product_qty": 1,     // Cantidad del otro material
  //             //     "product_uom_id": 8     // ID de la unidad de medida del otro material
  //             //   }]
  //             // ]
  //             "bom_line_ids":mrpbomLines
  //           }
  //         ]
  //       ]
  //     },
  //     "id": 1
  //   };
  //   console.log('mrpBom que se creara amy: ',body)
  //   const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  //   return this.http.post(this.API_URL, body, { headers });
  // }

  public createMrpBom(number:number,string:string,producTmpltId:number,cant:number,mrpBomLinesMadre: any,draft:SaleOrderDraft): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          2,           
          "LAfacil123-.-",          
          "mrp.bom",        
          "create",         
          [
            {
              "product_tmpl_id": producTmpltId,          
              "product_qty": cant,            
              "type": "normal",              
              "bool_field_1": false,      
              "int_field_1": draft.id,   
              "bom_line_ids":mrpBomLinesMadre
            }
          ]
        ]
      },
      "id": 1
    };
    console.log('mrpBom que se creara yoraine: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  public createMrpBomConTodosLosJuguetes(number:number,string:string,producTmpltId:number,cant:number,mrpBomLinesMadre: any,draft:SaleOrderDraft,temperaturaCaliente:string,temperaturaFria:string,observaciones:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          2,           
          "LAfacil123-.-",          
          "mrp.bom",        
          "create",         
          [
            {
              "product_tmpl_id": producTmpltId,          
              "product_qty": cant,            
              "type": "normal",              
              "bool_field_1": false,      
              "int_field_1": draft.id,
              "str_field_1":temperaturaCaliente,     
              "str_field_2":temperaturaFria,     
              "str_field_3":observaciones,     
              "bom_line_ids":mrpBomLinesMadre
            }
          ]
        ]
      },
      "id": 1
    };
    console.log('mrpBom que se creara yoraine: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  public createMrpBomConTodosLosJuguetes2(number:number,string:string,productId:number,
    producTmpltId:number,cant:number,mrpBomLinesMadre: any,draft:SaleOrderDraft,
    temperaturaCaliente:string,temperaturaFria:string,observaciones:string,
    presentacion:any,vehiculo:any,via:any,tinfusion:any,
    mg:any,ml:any,ui:any): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          2,           
          "LAfacil123-.-",          
          "mrp.bom",        
          "create",         
          [
            {
              "product_id": productId,          
              "product_tmpl_id": producTmpltId,          
              "product_qty": cant,            
              "type": "normal",              
              "bool_field_1": false,      
              "int_field_1": draft.id,
              "str_field_1":temperaturaCaliente,     
              "str_field_2":temperaturaFria,     
              "str_field_3":observaciones,     
              "bom_line_ids": [
                [0, 0, presentacion],
                [0, 0, vehiculo],
                [0, 0, via],
                [0, 0, tinfusion],
                [0, 0, mg],
                [0, 0, ml],
                [0, 0, ui]
              ]
            }
          ]
        ]
      },
      "id": 1
    };
    console.log('mrpBom que se creara yoraine: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  public getMrpBoms(number:number,string:string): Observable<any> {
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
          "mrp.bom",
          "search_read",
          [[]],
          {"fields": []}
        ]
      },
      id: 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  public updateMrpBomWrongDatabaseNotWorking(number:number,string:string,mrpBomId:number, cant:number, arrayIdsLineasQueSeVanAModificar:any,mrpBomLinesMadre: any): Observable<any> {
    // const body = {
    //   "jsonrpc": "2.0",
    //   "method": "call",
    //   "params": {
    //       "service": "object",
    //       "method": "execute_kw",
    //       "args": [
    //           "your_database_name",  // Replace with your actual database name
    //           2,  // UID
    //           "LAfacil123-.-",  // Password
    //           "mrp.bom",  // Model
    //           "write",  // Method to update
    //           [123],  // Replace 123 with the actual mrpBom ID you want to update
    //           {
    //               "product_qty": 10,  // New quantity (hardcoded as an example)
    //               "bom_line_ids": [
    //                   [6, 0, [101, 102, 103]],  // Replace 101, 102, 103 with actual line IDs
    //                   [0, 0, {
    //                       "product_id": 201,  // New product ID for a new line
    //                       "product_qty": 5,   // Quantity for the new line
    //                       "name": "New Component 1"  // Description for the new line
    //                   }],
    //                   [0, 0, {
    //                       "product_id": 202,  // New product ID for another new line
    //                       "product_qty": 3,   // Quantity for this line
    //                       "name": "New Component 2"  // Description for the new line
    //                   }]
    //               ]
    //           }
    //       ]
    //   },
    //   "id": 1
    // };
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              "your_database_name",  // Replace with your actual database name
              2,  // UID
              "LAfacil123-.-",  // Password
              "mrp.bom",  // Model
              "write",  // Method to update
              [mrpBomId],  // Replace 123 with the actual mrpBom ID you want to update
              {
                  "product_qty": cant,  // New quantity (hardcoded as an example)
                  "bom_line_ids": [
                      [6, 0, arrayIdsLineasQueSeVanAModificar],  // Replace 101, 102, 103 with actual line IDs
                      mrpBomLinesMadre
                      // [0, 0, {
                      //     "product_id": 201,  // New product ID for a new line
                      //     "product_qty": 5,   // Quantity for the new line
                      //     "name": "New Component 1"  // Description for the new line
                      // }],
                      // [0, 0, {
                      //     "product_id": 202,  // New product ID for another new line
                      //     "product_qty": 3,   // Quantity for this line
                      //     "name": "New Component 2"  // Description for the new line
                      // }]
                  ]
              }
          ]
      },
      "id": 1
    };
    //console.log('mrpBom que se creara silla: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }


  public deleteMrpBom(number:number,string:string,mrpBomId:number): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
            environment.db,
            2,           
            "LAfacil123-.-",       // Contraseña del usuario
              "mrp.bom",             // Nombre del modelo
              "unlink",              // Método para eliminar el registro
              [
                  [mrpBomId]           // ID del registro de BOM a eliminar (reemplazar con el ID real)
              ]
          ]
      },
      "id": 1
    };
    console.log('mrpBom que se creara amy: ',body)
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

  public getMrpBomLines(number:number,string:string): Observable<any> {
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
          {"fields": []}
        ]
      },
      id: 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }



  public deleteBomLine(number:number,string:string,mrpBomId:number): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
            environment.db,
              2,           
              "LAfacil123-.-",       // Contraseña del usuario
              "mrp.bom",             // Nombre del modelo BOM
              "unlink",              // Método para eliminar el registro
              [
                  [mrpBomId]           // ID del registro de BOM a eliminar (reemplazar con el ID real)
              ]
          ]
      },
      "id": 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }


  public getIdsToDeleteBYDRAFTOJO(number:number,string:string,draft_id:number,): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
            environment.db,        // Nombre de la base de datos
              2,                   // ID del usuario
              "LAfacil123-.-",     // Contraseña del usuario
              "mrp.bom",           // Modelo BOM
              "search",            // Método para buscar registros
              [
                  [
                      ["int_field_1", "=", draft_id]
                  ]
              ]
          ],
          "kwargs": {
              "context": {}
          }
      },
      "id": 5
    };
    console.log('consulta que se realizara: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }








  public getIdsToDelete(number:number,string:string,order_id:number,product_id:number,): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
            environment.db,        // Nombre de la base de datos
              2,                   // ID del usuario
              "LAfacil123-.-",     // Contraseña del usuario
              "mrp.bom",           // Modelo BOM
              "search",            // Método para buscar registros
              [
                  [
                      ["product_tmpl_id", "=", product_id],
                      ["int_field_1", "=", order_id]
                  ]
              ]
          ],
          "kwargs": {
              "context": {}
          }
      },
      "id": 5
    };
    console.log('consulta que se realizara: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }



  public deleteIds(number:number,string:string,deleteIdsArray:any,): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              environment.db,
              2,
              "LAfacil123-.-",
              "mrp.bom",
              "unlink",
              [
                deleteIdsArray  // Reemplazar con la lista de IDs obtenidos del resultado del paso anterior
              ]
          ]
      },
      "id": 2
    };
    console.log('consulta que se realizara: ',body)
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post(this.API_URL, body, { headers });
  }

  





  // public deleteBomLineByProductIdAndDraftId(number:number,string:string,product_id:number,order_id): Observable<any> {
  //   const body = {
  //     "jsonrpc": "2.0",
  //     "method": "call",
  //     "params": {
  //         "service": "object",
  //         "method": "execute_kw",
  //         "args": [
  //           environment.db,
  //             2,           
  //             "LAfacil123-.-",       // Contraseña del usuario
  //             "mrp.bom",             // Nombre del modelo BOM
  //             "unlink",              // Método para eliminar el registro
  //             [
  //                 [mrpBomId]           // ID del registro de BOM a eliminar (reemplazar con el ID real)
  //             ]
  //         ]
  //     },
  //     "id": 1
  //   };
  //   const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
  //   return this.http.post(this.API_URL, body, { headers });
  // }



  



}
