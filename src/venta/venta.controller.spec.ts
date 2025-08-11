import { Test, TestingModule } from '@nestjs/testing';
import { VentaController } from './venta.controller';
import { VentaService } from './venta.service';
import { CreateVentaDto } from './dto/create-venta.dto';

describe('VentaController', () => {
    let controller: VentaController;
    let service: VentaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [VentaController],
            providers: [
                {
                    provide: VentaService,
                    useValue: {
                        create: jest.fn(),
                        findAll: jest.fn(),
                        remove: jest.fn(),
                    },
                },
            ],
        }).compile();

        controller = module.get<VentaController>(VentaController);
        service = module.get<VentaService>(VentaService);
    });

    it('should be defined', () => {
        expect(controller).toBeDefined();
    });

    describe('create', () => {
        it('debe crear una venta', async () => {
            const dto: CreateVentaDto = {
                cliente: 1,
                venta: [
                    {
                        producto: 1,
                        cantidad: 3,
                    },
                ],
            };

            const mockVenta = { id: 1, ...dto };

            jest.spyOn(service, 'create').mockResolvedValue(mockVenta as any);

            const result = await controller.create(dto);
            expect(result).toEqual(mockVenta);
            expect(service.create).toHaveBeenCalledWith(dto);
        });
    });

    describe('findAll', () => {
        it('debe retornar todas las ventas', async () => {
            const mockVentas = [
                { id: 1, cliente: { id: 1, nombre: 'Juan' }, venta: [] },
                { id: 2, cliente: { id: 2, nombre: 'Ana' }, venta: [] },
            ];

            jest.spyOn(service, 'findAll').mockResolvedValue(mockVentas as any);

            const result = await controller.findAll();
            expect(result).toEqual(mockVentas);
            expect(service.findAll).toHaveBeenCalled();
        });
    });

    describe('remove', () => {
        it('debe eliminar una venta', async () => {
            const ventaId = 1;

            jest.spyOn(service, 'remove').mockResolvedValue({ deleted: true } as any);

            const result = await controller.remove(String(ventaId));
            expect(result).toEqual({ deleted: true });
            expect(service.remove).toHaveBeenCalledWith(ventaId);
        });
    });
});
