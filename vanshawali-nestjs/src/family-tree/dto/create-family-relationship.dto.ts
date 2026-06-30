import { IsNumber, IsString } from 'class-validator';

export class CreateFamilyRelationshipDto {
  @IsNumber()
  family_tree_id: number;

  @IsNumber()
  ancestor_id_1: number;

  @IsNumber()
  ancestor_id_2: number;

  @IsString()
  relationship_type: string;
}
