export interface Mix {
    id: number;
    name: string;
    description:string;
    create_uid:[number,string];
    categ_id:[number,string];
    default_code: boolean;
    list_price: number;
    qty_available: number;
    image_1920: boolean | string;
    presentacion:number;
    vehicle:number;
    volumen_final:number;
    concentracion_mg:number;
}
