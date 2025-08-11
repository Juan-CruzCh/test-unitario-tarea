import { DetalleVenta } from "../../venta/entities/venta.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Producto {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    nombre: string

    @Column()
    stock: number

    @Column()
    precio: number

    @OneToMany(() => DetalleVenta, detalle => detalle.venta, { cascade: true })
    detalle: DetalleVenta[];
}
