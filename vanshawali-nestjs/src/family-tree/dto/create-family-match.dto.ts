import { IsNumber, Max, Min } from 'class-validator';

export class CreateFamilyMatchDto {
  @IsNumber()
  ancestor_id_1: number;

  @IsNumber()
  ancestor_id_2: number;

  @IsNumber()
  family_tree_id_1: number;

  @IsNumber()
  family_tree_id_2: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  confidence_score: number;
}
