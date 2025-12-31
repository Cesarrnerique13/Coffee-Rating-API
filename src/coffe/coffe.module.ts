import { Module } from '@nestjs/common';
import { CoffeController } from './coffe.controller';
import { CoffeeService } from './coffe.service';

@Module({
  controllers: [CoffeController],
  providers: [CoffeeService],
})
export class CoffeModule {}
