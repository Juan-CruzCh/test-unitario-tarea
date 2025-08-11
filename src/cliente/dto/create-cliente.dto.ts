import { IsNotEmpty, IsString } from "class-validator"

export class CreateClienteDto {

    @IsString()
    @IsNotEmpty()
    ci: string

    @IsString()
    @IsNotEmpty()
    nombre: string

    @IsString()
    @IsNotEmpty()
    apellidos: string
}
