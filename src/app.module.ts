import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PlanificacionesModule } from './planificaciones/planificaciones.module';

@Module({
  imports: [PlanificacionesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
