import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductoModule } from './producto/producto.module';
import { VentaModule } from './venta/venta.module';
import { ClienteModule } from './cliente/cliente.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { hostDb, nombreBd, passowrdBd, userBd } from './config/config';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: hostDb,
      database: nombreBd,
      username: userBd,
      password: passowrdBd,
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true
    }),
    ProductoModule, VentaModule, ClienteModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
