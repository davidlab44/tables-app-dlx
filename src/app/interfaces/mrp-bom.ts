import { Vehicle } from "./vehicle";

export interface MrpBom {
}


export interface MrpBomLine {
    product_id: number,
    product_qty: number,
    product_uom_id: number,
    str_field_5: string;
}
