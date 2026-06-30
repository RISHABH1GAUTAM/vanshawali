import { IsIn, IsOptional, IsString } from 'class-validator';

export class CreateFamilyTreeDto {
  @IsString()
  tree_name: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsIn(['PUBLIC', 'COMMUNITY', 'PRIVATE'])
  visibility_level?: string;
}
