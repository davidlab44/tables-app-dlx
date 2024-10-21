import { SaleOrderDraft, SaleOrderLine } from "./sale-order";

export interface ObjectToPrint {
    granId: number;
    sol: SaleOrderLine; // Type here is SaleOrderLine
    mrpBomId: number;
    mrpBom: any; // Adjust type as needed
    draft: SaleOrderDraft; // Adjust type as needed
    cantidad: any; // Adjust type as needed
    via: any; // Adjust type as needed
    objectToPrintMrpBomLines: any[]; // Adjust type as needed
    mrpBomLinesMadre: any; // Adjust type as needed
    concentracionMg: any; // Adjust type as needed
    concentracionMl: any; // Adjust type as needed
    concentracionVf: any; // Adjust type as needed
    temperaturaCaliente: string;
    temperaturaFria: string;
    observaciones: string;
    qfLibera: string;
    qfElabora: string;
}