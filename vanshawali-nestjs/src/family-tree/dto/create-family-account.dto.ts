import { IsNumber } from 'class-validator';

export class CreateFamilyAccountDto {
  @IsNumber()
  family_tree_id: number;
}
