import { IsNumber, Max, Min } from 'class-validator';

export class updateRatingDto {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNumber()
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @Min(0)
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @Max(10)
  rating: number;
}
