import {
  HttpStatus,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateVentaDto } from './dto/create-venta.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DetalleVenta, Venta } from './entities/venta.entity';
import { In, Repository } from 'typeorm';
import { Producto } from '../producto/entities/producto.entity';
import { Cliente } from '../cliente/entities/cliente.entity';
import { DetalleVentaI } from './interface/venta.interface';

@Injectable()
export class VentaService {
  constructor(
    @InjectRepository(Venta)
    private ventaRepository: Repository<Venta>,

    @InjectRepository(DetalleVenta)
    private detalleVentaRepository: Repository<DetalleVenta>,

    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,

    @InjectRepository(Cliente)
    private clienteRepository: Repository<Cliente>,
  ) { }

  async create(createVentaDto: CreateVentaDto) {
    const cliente = await this.clienteRepository.findOne({
      where: { id: createVentaDto.cliente },
    });

    if (!cliente) {
      throw new NotFoundException('Cliente no encontrado');
    }

    const productos = await this.productoRepository.find({
      where: { id: In(createVentaDto.venta.map((item) => item.producto)) },
    });

    if (productos.length !== createVentaDto.venta.length) {
      throw new NotFoundException('Uno o más productos no encontrados');
    }

    const venta = this.ventaRepository.create({ cliente });
    await this.ventaRepository.save(venta);

    for (let i = 0; i < productos.length; i++) {
      const dataVenta = createVentaDto.venta[i];
      productos[i].stock -= dataVenta.cantidad;

      const detalle: DetalleVentaI = {
        cantidad: dataVenta.cantidad,
        precioUnitario: productos[i].precio,
        producto: productos[i],
        venta: venta,
      };

      const detalleVenta = this.detalleVentaRepository.create(detalle);
      await this.detalleVentaRepository.save(detalleVenta);
    }

    await this.productoRepository.save(productos);

    return { status: HttpStatus.OK };
  }

  async findAll() {
    const ventas = await this.ventaRepository.find({
      relations: ['cliente', 'detalle', 'detalle.producto'],
    });
    return ventas;
  }


  async remove(id: number) {
    const venta = await this.ventaRepository.findOne({
      where: { id },
      relations: ['detalle'],
    });

    if (!venta) {
      throw new NotFoundException('Venta no encontrada');
    }

    await this.detalleVentaRepository.remove(venta.detalle);
    await this.ventaRepository.remove(venta);

    return { status: HttpStatus.OK, message: 'Venta eliminada' };
  }
}
