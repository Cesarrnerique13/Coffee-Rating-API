import { Module } from '@nestjs/common';
import { CoffeModule } from './coffe/coffe.module';

@Module({
  imports: [CoffeModule],
})
export class AppModule {}
