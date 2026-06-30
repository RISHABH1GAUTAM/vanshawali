import { IsNumberString, IsOptional, IsString } from 'class-validator';

export class SearchAncestorDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  village_id?: string;

  @IsOptional()
  @IsString()
  district_id?: string;

  @IsOptional()
  @IsString()
  gotra?: string;

  @IsOptional()
  @IsNumberString()
  generation_level?: string;
}
