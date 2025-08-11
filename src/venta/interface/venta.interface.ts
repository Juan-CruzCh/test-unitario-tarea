import { Producto } from "src/producto/entities/producto.entity";
import { Venta } from "../entities/venta.entity";

export interface DetalleVentaI {

    cantidad: number;


    precioUnitario: number;


    venta: Venta;


    producto: Producto;
}