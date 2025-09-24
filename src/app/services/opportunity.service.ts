import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductData } from '../interfaces/opportunity';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OpportunityService {

  private API_URL = environment.apiHost;

  constructor(private http: HttpClient) { }

  public getProducts(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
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
    return this.http.post<any>(this.API_URL, body);
  }

  public getProductsByCat(id:number,password:string,categId:number): Observable<any> {
    console.log('getProductByCategory checking categ',categId)
    
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          id,
          password,
          "product.product",
          "search_read",
          [
            [
              // ["type", "=", "product"],
              ["pos_categ_ids", "=", categId],
            ],
            // ["id","name","qty_available","","create_date"]
            ["id","name","qty_available","create_date"]
          ],
          {}
        ]
      }
    };
    //console.log("peticion",body)
    return this.http.post<any>(this.API_URL, body);
  }


   public getPosCategories(id:number,password:string,): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          id,
          password,
          "pos.category",
          "search_read",
          [
            [],
            ["id", "name", "parent_id"]
          ]
        ]
      }
    };
    console.log('url',environment.apiHost);
    console.log('peticion body',body);
    return this.http.post<any>(this.API_URL, body);
  }


  //traer todos los productos excepto los Util
  //adentro hay un ejemplo de como hacer locontrario, es ecir , traer todas las Util
  public getProductTypeConsumable(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          id,
          password,
          "product.product",
          "search_read",
          [
            [
              ["type", "=", "consu"],
              ["categ_id.name", "!=", "Util"]
            ],
            ["id","product_tmpl_id","name", "description", "default_code", "list_price", "qty_available", "image_1920", "categ_id", "create_uid"]
          ],
          // [
          //   [
          //     //["type", "=", "product"]
          //     //["categ_id", "=", 7]  // Filtro para la categoría
          //   ]
          // ],
          {}
        ]
      }
    };
    return this.http.post<any>(this.API_URL, body);
  }

  public getProductLoteANdExpiratioDate(id:number,password:string,product_id): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
          id,
          password,
          "product.product",
          "search_read",
          [
            [
              ["id", "=", product_id]  // Assuming product_id is the ID of the product you want to retrieve
            ]
          ],
          [
            "name",
            "description",
            "default_code",
            "list_price",
            "qty_available",
            "image_1920",
            "categ_id",
            "create_uid",
            "lote",                // Include 'lote' field
            "expiration_date"      // Include 'expiration date' field
          ],
          {}
        ]
      }
    };
    return this.http.post<any>(this.API_URL, body);
  }





  
  

  public getProductCategoryOfaParticularProduct(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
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
    return this.http.post<any>(this.API_URL, body);
  }


  public obtenerTodosLosProductosQuePertenecenAUnaCategoria(id:number,password:string): Observable<any> {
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
    return this.http.post<any>(this.API_URL, body);
  }


  public getWomCategoryOfAProduct(id:number,password:string): Observable<any> {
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
    return this.http.post<any>(this.API_URL, body);
  }


  public getVehicles(id:number,password:string): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,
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
    return this.http.post<any>(this.API_URL, body);
  }


  public getAllWomCategoriesGeneric(id:number,password:string): Observable<any> {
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
    return this.http.post<any>(this.API_URL, body);
  }



  public getWomRelatedToACategory(id:number,password:string,wom:number): Observable<any> {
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
    return this.http.post<any>(this.API_URL, body);
  }


  


  

  public createProduct(productData: ProductData): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
        "service": "object",
        "method": "execute_kw",
        "args": [
          environment.db,   // Replace with your database name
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