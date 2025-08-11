import { Test, TestingModule } from '@nestjs/testing';
import { ClienteService } from './cliente.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Cliente } from './entities/cliente.entity';
import { Repository } from 'typeorm';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

describe('ClienteService', () => {
  let service: ClienteService;
  let repo: Repository<Cliente>;

  const mockRepository = {
    create: jest.fn(dto => ({ id: 1, ...dto })),
    save: jest.fn(entity => Promise.resolve({ ...entity })),
    find: jest.fn(() => Promise.resolve([{ id: 1, nombre: 'Juan' }])),
    findOne: jest.fn(id => Promise.resolve({ id, nombre: 'Juan' })),
    update: jest.fn((id, dto) => Promise.resolve({ id, ...dto })),
    delete: jest.fn(id => Promise.resolve({ affected: 1 })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ClienteService,
        {
          provide: getRepositoryToken(Cliente),
          useValue: mockRepository,
        },
      ],
    }).compile();

    service = module.get<ClienteService>(ClienteService);
    repo = module.get<Repository<Cliente>>(getRepositoryToken(Cliente));
  });

  it('debería estar definido', () => {
    expect(service).toBeDefined();
  });

  it('debería crear un cliente', async () => {
    const dto: CreateClienteDto = {
      nombre: 'juan carlos',
      apellidos: 'chocllu',
      ci: '777',
    };

    const result = await service.create(dto);

    expect(result).toEqual({
      id: 1,
      nombre: 'juan carlos',
      apellidos: 'chocllu',
      ci: '777',
    });

    expect(repo.create).toHaveBeenCalledWith(dto);
    expect(repo.save).toHaveBeenCalled();
  });

  it('debería retornar todos los clientes', async () => {
    const result = await service.findAll();
    expect(result).toEqual([{ id: 1, nombre: 'Juan' }]);
    expect(repo.find).toHaveBeenCalled();
  });

  it('debería actualizar un cliente', async () => {
    const dto: UpdateClienteDto = { nombre: 'Carlos' };

    const result = await service.update(1, dto);
    expect(result).toEqual({ id: 1, nombre: 'Carlos' });
    expect(repo.update).toHaveBeenCalledWith(1, dto);
  });

  it('debería eliminar un cliente', async () => {
    const result = await service.remove(1);
    expect(result).toEqual({ affected: 1 });
    expect(repo.delete).toHaveBeenCalledWith(1);
  });
});
