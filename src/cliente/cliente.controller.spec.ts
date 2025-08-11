// cliente.controller.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { ClienteController } from './cliente.controller';
import { ClienteService } from './cliente.service';
import { CreateClienteDto } from './dto/create-cliente.dto';
import { UpdateClienteDto } from './dto/update-cliente.dto';

describe('ClienteController', () => {
  let controller: ClienteController;
  let service: ClienteService;

  const mockClienteService = {
    create: jest.fn(dto => ({
      id: 1,
      ...dto,
    })),
    findAll: jest.fn(() => [
      { id: 1, nombre: 'Juan' },
      { id: 2, nombre: 'Pedro' },
    ]),
    update: jest.fn((id, dto) => ({
      id,
      ...dto,
    })),
    remove: jest.fn(id => ({ deleted: true })),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ClienteController],
      providers: [
        {
          provide: ClienteService,
          useValue: mockClienteService,
        },
      ],
    }).compile();

    controller = module.get<ClienteController>(ClienteController);
    service = module.get<ClienteService>(ClienteService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('registrar cliente', () => {
    const dto: CreateClienteDto = { nombre: 'juan carlos', apellidos: 'chocllu', ci: '777' };
    expect(controller.create(dto)).toEqual({
      id: 1,
      nombre: 'juan carlos',
      apellidos: 'chocllu',
      ci: '777',
    });
    expect(service.create).toHaveBeenCalledWith(dto);
  });

  it('listar clientes', () => {
    expect(controller.findAll()).toEqual([
      { id: 1, nombre: 'Juan' },
      { id: 2, nombre: 'Pedro' },
    ]);
    expect(service.findAll).toHaveBeenCalled();
  });

  it('actualizar cliente', () => {
    const dto: UpdateClienteDto = { nombre: 'Ana' };
    expect(controller.update('1', dto)).toEqual({
      id: 1,
      nombre: 'Ana',
    });
    expect(service.update).toHaveBeenCalledWith(1, dto);
  });

  it('eliminar cliente', () => {
    expect(controller.remove('1')).toEqual({ deleted: true });
    expect(service.remove).toHaveBeenCalledWith(1);
  });
});
