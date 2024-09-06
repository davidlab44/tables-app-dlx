import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ProductData } from '../interfaces/opportunity';

@Injectable({
  providedIn: 'root'
})
export class OpportunityService {

  constructor(private http: HttpClient) { }

  public getUsers(): Observable<any> {
    const body = {
      "jsonrpc": "2.0",
      "method": "call",
      "params": {
          "service": "object",
          "method": "execute_kw",
          "args": [
              "violet",
              2,
              "LAfacil123-.-",
              "product.product",
              "search_read",
              [[], ["name", "default_code", "list_price", "qty_available", "image_1920", "categ_id", "create_uid"]],
              {}
          ]
      },
      "id": 1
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
              "name": "Name2",     // Hardcoded product name
              "list_price": 2,            // Hardcoded price
              "type": "service",                // Product type (e.g., 'consu' for consumable, 'service' for services)
              "categ_id": 1,                  // Example category ID
              "description": "description", // Example description (optional)
              "image_1920" : "/9j/4AAQSkZJRgABAQEAFAAUAAD/4gHYSUNDX1BST0ZJTEUAAQEAAAHIAAAAAAQwAABtbnRyUkdCIFhZWiAH4AABAAEAAAAAAABhY3NwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAA9tYAAQAAAADTLQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlkZXNjAAAA8AAAACRyWFlaAAABFAAAABRnWFlaAAABKAAAABRiWFlaAAABPAAAABR3dHB0AAABUAAAABRyVFJDAAABZAAAAChnVFJDAAABZAAAAChiVFJDAAABZAAAAChjcHJ0AAABjAAAADxtbHVjAAAAAAAAAAEAAAAMZW5VUwAAAAgAAAAcAHMAUgBHAEJYWVogAAAAAAAAb6IAADj1AAADkFhZWiAAAAAAAABimQAAt4UAABjaWFlaIAAAAAAAACSgAAAPhAAAts9YWVogAAAAAAAA9tYAAQAAAADTLXBhcmEAAAAAAAQAAAACZmYAAPKnAAANWQAAE9AAAApbAAAAAAAAAABtbHVjAAAAAAAAAAEAAAAMZW5VUwAAACAAAAAcAEcAbwBvAGcAbABlACAASQBuAGMALgAgADIAMAAxADb/2wBDAKBueIx4ZKCMgoy0qqC+8P//8Nzc8P//////////////////////////////////////////////////////////2wBDAaq0tPDS8P//////////////////////////////////////////////////////////////////////////////wAARCAFAAT0DASIAAhEBAxEB/8QAGAABAQEBAQAAAAAAAAAAAAAAAAMEAgH/xAAxEAEAAgAEAggGAgMBAQAAAAAAAQIDERJRE1IEITFhcYGR8CIyM0FCoSOxFDRiROH/xAAUAQEAAAAAAAAAAAAAAAAAAAAA/8QAFBEBAAAAAAAAAAAAAAAAAAAAAP/aAAwDAQACEQMRAD8AsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFp0xMz9nNb1v2SDoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHOLOWHZliZrMTDViV1UmGUGus6qxMfd6l0ec6zGyoAAAAAAAAAAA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"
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