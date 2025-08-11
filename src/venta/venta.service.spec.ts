import { Test, TestingModule } from '@nestjs/testing';
import { VentaService } from './venta.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Venta, DetalleVenta } from './entities/venta.entity';
import { Producto } from '../producto/entities/producto.entity';
import { Cliente } from '../cliente/entities/cliente.entity';
import { Repository } from 'typeorm';
import { CreateVentaDto } from './dto/create-venta.dto';

describe('VentaService', () => {
    let service: VentaService;
    let ventaRepository: Repository<Venta>;
    let detalleVentaRepository: Repository<DetalleVenta>;
    let productoRepository: Repository<Producto>;
    let clienteRepository: Repository<Cliente>;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                VentaService,
                {
                    provide: getRepositoryToken(Venta),
                    useValue: {
                        create: jest.fn(),
                        save: jest.fn(),
                        find: jest.fn(),
                    },
                },
                {
                    provide: getRepositoryToken(DetalleVenta),
                    useValue: {
                        create: jest.fn(),
                        save: jest.fn(),
                    },
                },
                {
                    provide: getRepositoryToken(Producto),
                    useValue: {
                        find: jest.fn(),
                        save: jest.fn(),
                    },
                },
                {
                    provide: getRepositoryToken(Cliente),
                    useValue: {
                        findOne: jest.fn(),
                    },
                },
            ],
        }).compile();

        service = module.get<VentaService>(VentaService);
        ventaRepository = module.get(getRepositoryToken(Venta));
        detalleVentaRepository = module.get(getRepositoryToken(DetalleVenta));
        productoRepository = module.get(getRepositoryToken(Producto));
        clienteRepository = module.get(getRepositoryToken(Cliente));
    });

    it('crear venta ', async () => {
        const cliente = { id: 1, nombre: 'Juan' } as Cliente;
        const producto = { id: 1, precio: 100, stock: 10 } as Producto;
        const venta = { id: 1, cliente } as Venta;

        const createVentaDto: CreateVentaDto = {
            cliente: 1,
            venta: [{ producto: 1, cantidad: 2 }],
        };

        jest.spyOn(clienteRepository, 'findOne').mockResolvedValue(cliente);
        jest.spyOn(productoRepository, 'find').mockResolvedValue([producto]);
        jest.spyOn(ventaRepository, 'create').mockReturnValue(venta);
        jest.spyOn(ventaRepository, 'save').mockResolvedValue(venta);
        jest.spyOn(detalleVentaRepository, 'create').mockImplementation((data) => data as DetalleVenta);
        jest.spyOn(detalleVentaRepository, 'save').mockResolvedValue({} as DetalleVenta);
        jest.spyOn(productoRepository, 'save').mockResolvedValue(producto);

        const result = await service.create(createVentaDto);

        expect(result).toEqual({ status: 200 });
        expect(clienteRepository.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
        expect(productoRepository.find).toHaveBeenCalled();
        expect(ventaRepository.create).toHaveBeenCalled();
        expect(detalleVentaRepository.save).toHaveBeenCalled();
        expect(productoRepository.save).toHaveBeenCalled();
    });
});
