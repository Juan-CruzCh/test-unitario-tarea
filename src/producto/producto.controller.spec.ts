import { Test, TestingModule } from '@nestjs/testing';
import { ProductoController } from './producto.controller';
import { ProductoService } from './producto.service';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

describe('ProductoController', () => {
    let controller: ProductoController;
    let service: ProductoService;


    const mockProductoService = {
        create: jest.fn(dto => ({ id: 1, ...dto })),
        findAll: jest.fn(() => [
            { id: 1, nombre: 'Manzana', stock: 50, precio: 2 },
            { id: 2, nombre: 'Banana', stock: 30, precio: 1 },
            { id: 3, nombre: 'Naranja', stock: 40, precio: 1.5 },
        ]),
        update: jest.fn((id, dto) => ({ id, ...dto })),
        remove: jest.fn(id => ({ deleted: true })),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            controllers: [ProductoController],
            providers: [
                {
                    provide: ProductoService,
                    useValue: mockProductoService,
                },
            ],
        }).compile();

        controller = module.get<ProductoController>(ProductoController);
        service = module.get<ProductoService>(ProductoService);
    });

    it('debería estar definido', () => {
        expect(controller).toBeDefined();
    });

    it('debería crear un producto', () => {
        const dto: CreateProductoDto = {
            nombre: 'Fresa',
            stock: 25,
            precio: 3,
        };
        expect(controller.create(dto)).toEqual({
            id: 1,
            nombre: 'Fresa',
            stock: 25,
            precio: 3,
        });
        expect(service.create).toHaveBeenCalledWith(dto);
    });

    it('debería retornar todos los productos', () => {
        expect(controller.findAll()).toEqual([
            { id: 1, nombre: 'Manzana', stock: 50, precio: 2 },
            { id: 2, nombre: 'Banana', stock: 30, precio: 1 },
            { id: 3, nombre: 'Naranja', stock: 40, precio: 1.5 },
        ]);
        expect(service.findAll).toHaveBeenCalled();
    });

    it('debería actualizar un producto', () => {
        const dto: UpdateProductoDto = { nombre: 'Manzana Roja', stock: 60, precio: 2.5 };
        expect(controller.update('1', dto)).toEqual({
            id: 1,
            nombre: 'Manzana Roja',
            stock: 60,
            precio: 2.5,
        });
        expect(service.update).toHaveBeenCalledWith(1, dto);
    });

    it('debería eliminar un producto', () => {
        expect(controller.remove('1')).toEqual({ deleted: true });
        expect(service.remove).toHaveBeenCalledWith(1);
    });
});
