import { Injectable, NotFoundException } from '@nestjs/common';
import { updateRatingDto } from './dto/updaterating.dto';

export interface coffeeTypes {
  cafe: string;
  rating?: number;
  id: number;
}

@Injectable()
export class CoffeeService {
  private coffeeTypes: coffeeTypes[] = [
    { cafe: 'Dulce latte', rating: 10, id: 1 },
    { cafe: 'Teddy', rating: 7, id: 2 },
    { cafe: 'Mexican mocha', rating: 8, id: 3 },
    { cafe: 'Matcha cafe', id: 4 },
  ];
  getRatedCoffees() {
    const coffeeWithRating = this.coffeeTypes.filter(
      (cafe) => cafe.rating !== undefined && cafe.rating !== null,
    );

    if (coffeeWithRating.length === 0) {
      throw new NotFoundException(`No rated coffees found`);
    }

    return coffeeWithRating;
  }

  updateRating(name: string, input: updateRatingDto) {
    const coffeeIndex = this.coffeeTypes.findIndex(
      (coffee) => coffee.cafe === name,
    );

    if (coffeeIndex === -1) {
      throw new NotFoundException(`coffe with cafe:${name} not found`);
    }

    this.coffeeTypes[coffeeIndex] = {
      ...this.coffeeTypes[coffeeIndex],
      ...input,
    };

    return this.coffeeTypes[coffeeIndex];
  }
}
