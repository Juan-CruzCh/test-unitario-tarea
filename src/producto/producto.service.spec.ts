import { Test, TestingModule } from '@nestjs/testing';
import { ProductoService } from './producto.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Producto } from './entities/producto.entity';
import { Repository } from 'typeorm';
import { NotFoundException } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';

describe('ProductoService', () => {
    let service: ProductoService;
    let repo: Repository<Producto>;

    const mockRepository = {
        create: jest.fn(dto => ({ id: 1, ...dto })),
        save: jest.fn(entity => Promise.resolve(entity)),
        find: jest.fn(() => Promise.resolve([
            { id: 1, nombre: 'Manzana', stock: 50, precio: 2 },
            { id: 2, nombre: 'Banana', stock: 30, precio: 1 },
        ])),
        findOne: jest.fn(({ where: { id } }) => {
            if (id === 1) {
                return Promise.resolve({ id: 1, nombre: 'Manzana', stock: 50, precio: 2 });
            }
            return Promise.resolve(null);
        }),
        update: jest.fn((id, dto) => Promise.resolve({ affected: 1 })),
        delete: jest.fn(id => Promise.resolve({ affected: 1 })),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                ProductoService,
                {
                    provide: getRepositoryToken(Producto),
                    useValue: mockRepository,
                },
            ],
        }).compile();

        service = module.get<ProductoService>(ProductoService);
        repo = module.get<Repository<Producto>>(getRepositoryToken(Producto));
    });

    it('debería estar definido', () => {
        expect(service).toBeDefined();
    });

    it('debería crear un producto', async () => {
        const dto: CreateProductoDto = { nombre: 'Fresa', stock: 25, precio: 3 };

        const result = await service.create(dto);

        expect(repo.create).toHaveBeenCalledWith(dto);
        expect(repo.save).toHaveBeenCalledWith(expect.objectContaining(dto));
        expect(result).toEqual({ id: 1, ...dto });
    });

    it('debería retornar todos los productos', async () => {
        const result = await service.findAll();

        expect(repo.find).toHaveBeenCalled();
        expect(result).toEqual([
            { id: 1, nombre: 'Manzana', stock: 50, precio: 2 },
            { id: 2, nombre: 'Banana', stock: 30, precio: 1 },
        ]);
    });

    describe('update', () => {
        it('debería actualizar un producto existente', async () => {
            const dto: UpdateProductoDto = { nombre: 'Manzana Roja', stock: 60, precio: 2.5 };

            const result = await service.update(1, dto);

            expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
            expect(repo.update).toHaveBeenCalledWith(1, dto);
            expect(result).toEqual({ affected: 1 });
        });

        it('debería lanzar NotFoundException si no existe el producto', async () => {
            const dto: UpdateProductoDto = { nombre: 'No existe' };

            await expect(service.update(99, dto)).rejects.toThrow(NotFoundException);
            expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 99 } });
        });
    });

    describe('remove', () => {
        it('debería eliminar un producto existente', async () => {
            const result = await service.remove(1);

            expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
            expect(repo.delete).toHaveBeenCalledWith(1);
            expect(result).toEqual({ affected: 1 });
        });

        it('debería lanzar NotFoundException si no existe el producto', async () => {
            await expect(service.remove(99)).rejects.toThrow(NotFoundException);
            expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 99 } });
        });
    });
});
