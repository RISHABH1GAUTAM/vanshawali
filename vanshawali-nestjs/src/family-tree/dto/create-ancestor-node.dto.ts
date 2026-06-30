import { IsBoolean, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateAncestorNodeDto {
  @IsNumber()
  family_tree_id: number;

  @IsString()
  full_name: string;

  @IsNumber()
  generation_level: number;

  @IsString()
  gender: string;

  @IsString()
  relationship_type: string;

  @IsOptional()
  @IsNumber()
  birth_year_approx?: number;

  @IsOptional()
  @IsString()
  village_id?: string;

  @IsOptional()
  @IsString()
  gotra?: string;

  @IsOptional()
  @IsString()
  occupation?: string;

  @IsOptional()
  @IsString()
  spouse_names?: string;

  @IsOptional()
  @IsString()
  source_of_information?: string;

  @IsOptional()
  @IsString()
  additional_notes?: string;

  @IsOptional()
  @IsBoolean()
  is_living?: boolean;

  @IsOptional()
  @IsString()
  district_id?: string;

  @IsOptional()
  @IsString()
  state_id?: string;

  @IsOptional()
  father_id?: number;

  @IsOptional()
  mother_id?: number;

  @IsOptional()
  spouse_id?: number;
}
