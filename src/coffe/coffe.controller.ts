import {
  Body,
  Controller,
  Get,
  HttpCode,
  Param,
  Put,
} from '@nestjs/common';
import { CoffeeService } from './coffe.service';
import { updateRatingDto } from './dto/updaterating.dto';

@Controller('coffe')
export class CoffeController {
  constructor(private coffeService: CoffeeService) {}

  @Get('rating')
  @HttpCode(200)
  getRatedCoffees() {
    return this.coffeService.getRatedCoffees();
  }

  @Put(':name')
  @HttpCode(201)
  updateRating(@Param('name') name: string, @Body() input: updateRatingDto) {
    return this.coffeService.updateRating(name, input);
  }
}
