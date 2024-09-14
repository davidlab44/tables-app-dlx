import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductData } from '../interfaces/opportunity';

@Injectable({
  providedIn: 'root'
})
export class OpportunityService {

  constructor(private http: HttpClient) { }



  public getProducts(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          id,
          password,
          "product.product",
          "search_read",
          [
            [
              ["type", "=", "product"]
            ],
            ["name", "description", "default_code", "list_price", "qty_available", "image_1920", "categ_id", "create_uid"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }

  public getProductTypeConsumable(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          id,
          password,
          "product.product",
          "search_read",
          [
            [
              ["type", "=", "consu"],
              ["categ_id.name", "!=", "Util"]
            ],
            ["name", "description", "default_code", "list_price", "qty_available", "image_1920", "categ_id", "create_uid"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }


  public getProductCategoryOfaParticularProduct(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          id,
          password,
          "product.product",
          "search_read",
          [
            [
              ["categ_id.name", "!=", "Util"]
            ],
            ["name", "description", "default_code", "list_price", "qty_available", "image_1920", "categ_id", "create_uid"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }


  public obtenerTodosLosProductosQuePertenecenAUnaCategoria(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          2,
          "LAfacil123-.-",
          "product.product",
          "search_read",
          [
            [
              ["categ_id", "!=", 1]
            ],
            ["name", "description", "default_code", "list_price", "qty_available", "image_1920", "categ_id", "create_uid"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }


  public getWomCategoryOfAProduct(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          2,
          "LAfacil123-.-",
          "product.product",
          "search_read",
          [
            [
              ["name", "=", "Vehiculo"]
            ],
            ["uom_id"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }


  public getVehicles(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          id,
          password,
          "product.product",
          "search_read",
          [
            [
              ["categ_id.name", "!=", "Util"]
            ],
            ["name", "description", "default_code", "list_price", "qty_available", "image_1920", "categ_id", "create_uid"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }


  public getAllWomCategoriesGeneric(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          2,
          "LAfacil123-.-",
          "uom.category",
          "search_read",
          [
            [],
            ["id", "name"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }



  public getWomRelatedToACategory(id:number,password:string,wom:number): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "vic",
          2,
          "LAfacil123-.-",
          "uom.uom",
          "search_read",
          [
            [
              ["category_id", "=", wom]
            ],
            ["id", "name"]
          ],
          {}
        ]
      }
    };
    return this.http.post<any>('/jsonrpc', body);
  }


  


  

  public createProduct(productData: ProductData): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          "violet",   // Replace with your database name
          2,
          "LAfacil123-.-", // Password (replace with your password)
          "product.product", // Odoo model
          "create",          // Odoo method to create a new record
          [
            {
              "name": "Name4",     // Hardcoded product name
              "list_price": 2,            // Hardcoded price
              "type": "service",                // Product type (e.g., 'consu' for consumable, 'service' for services)
              "categ_id": 1,                  // Example category ID
              "description": "description", // Example description (optional)
              "image_1920" : productData.resizedImage 
            }
          ]
        ]
      },
      "id": 1
    };
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post('/jsonrpc', body, { headers });
  }

  
}