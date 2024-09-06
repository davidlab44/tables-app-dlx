export interface Opportunity {
    id: number;
    name: string;
    default_code: boolean;
    list_price: number;
    qty_available: number;
}

export interface ProductData {
    name: string;
    list_price: number;
    type: string;
    categ_id: number;
    description: string;
    resizedImage:string;
}
