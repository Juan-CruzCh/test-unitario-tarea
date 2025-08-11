import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, IsNumber, ValidateNested } from "class-validator";

export class CreateVentaDto {
    @IsNotEmpty()
    @IsNumber()
    cliente: number

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => DetallVenta)
    venta: DetallVenta[]


}

class DetallVenta {
    @IsNotEmpty()
    @IsNumber()
    producto: number


    @IsNotEmpty()
    @IsNumber()
    cantidad: number
}
