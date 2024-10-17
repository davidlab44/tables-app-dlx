export interface Mix {
    id: number;
    product_tmpl_id:[number,string];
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
    via_de_administracion:number;
    volumen_final:any;
    concentracion_mg:any;
    duracionFrio:any;
    duracionCaliente:any;
    observaciones:string;
}
