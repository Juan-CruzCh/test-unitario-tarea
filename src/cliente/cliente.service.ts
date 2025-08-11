import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';
import { Repository } from 'typeorm';
import { Cliente } from './entities/cliente.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private clienteRepository: Repository<Cliente>,
  ) { }
  async create(createClienteDto: CreateClienteDto) {
    const verificarCi = await this.clienteRepository.findOne({ where: { ci: createClienteDto.ci } })
    if (verificarCi && verificarCi.ci) {
      throw new ConflictException()
    }
    const cliente = await this.clienteRepository.create(createClienteDto)
    this.clienteRepository.save(cliente)
    return cliente;
  }

  async findAll() {
    const clientes = await this.clienteRepository.find()
    return clientes;
  }



  async update(id: number, updateClienteDto: UpdateClienteDto) {
    const cliente = await this.clienteRepository.findOne({ where: { id: id } })
    if (!cliente) {
      throw new NotFoundException()
    }
    return this.clienteRepository.update(id, updateClienteDto)

  }

  async remove(id: number) {
    const cliente = await this.clienteRepository.findOne({ where: { id: id } })
    if (!cliente) {
      throw new NotFoundException()
    }
    return this.clienteRepository.delete(id)
  }
}
