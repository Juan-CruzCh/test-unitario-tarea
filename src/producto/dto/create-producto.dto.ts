import { IsNotEmpty, IsNumber, IsString } from "class-validator"

export class CreateProductoDto {

    @IsString()
    @IsNotEmpty()
    nombre: string

    @IsNumber()
    @IsNotEmpty()
    stock: number
    @IsNumber()
    @IsNotEmpty()
    precio: number
}
