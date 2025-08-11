import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Repository } from 'typeorm';

@Injectable()
export class ProductoService {
  constructor(
    @InjectRepository(Producto)
    private productoRepository: Repository<Producto>,
  ) { }

  async create(createProductoDto: CreateProductoDto) {
    const producto = await this.productoRepository.create(createProductoDto)
    this.productoRepository.save(producto)

    return producto;
  }

  async findAll() {
    const productos = await this.productoRepository.find()
    return productos
  }



  async update(id: number, updateProductoDto: UpdateProductoDto) {
    const producto = await this.productoRepository.findOne({ where: { id: id } })
    if (!producto) {
      throw new NotFoundException()
    }
    return this.productoRepository.update(id, updateProductoDto)
  }

  async remove(id: number) {
    const producto = await this.productoRepository.findOne({ where: { id: id } })
    if (!producto) {
      throw new NotFoundException()
    }
    return this.productoRepository.delete(id)
  }
}
