import { Venta } from "../../venta/entities/venta.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Cliente {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    ci: string

    @Column()
    nombre: string

    @Column()
    apellidos: string


    @OneToMany(() => Venta, venta => venta.cliente)
    ventas: Venta[];
}
