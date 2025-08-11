import { Cliente } from "../../cliente/entities/cliente.entity";
import { Producto } from "../../producto/entities/producto.entity";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Venta {
    @PrimaryGeneratedColumn()
    id: number;

    @ManyToOne(() => Cliente, cliente => cliente.ventas, { onDelete: 'SET NULL' })
    cliente: Cliente;

    @OneToMany(() => DetalleVenta, detalle => detalle.venta)
    detalle: DetalleVenta[];
}


@Entity()
export class DetalleVenta {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    cantidad: number;

    @Column('decimal')
    precioUnitario: number;

    @ManyToOne(() => Venta, venta => venta.detalle, { onDelete: 'CASCADE' })
    venta: Venta;

    @ManyToOne(() => Producto, producto => producto.detalle)
    producto: Producto;
}
