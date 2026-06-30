import {
  IsOptional,
  IsString,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateProfileDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  full_name: string;

  @IsOptional()
  @Matches(/^[6-9]\d{9}$/, {
    message: 'Enter a valid Indian mobile number',
  })
  mobile_number: string;

  @IsOptional()
  @IsString()
  gender: string;

  @IsOptional()
  @IsString()
  date_of_birth: string;

  @IsOptional()
  @IsString()
  village_id: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  gotra: string;

  @IsOptional()
  @IsString()
  @MinLength(3)
  @MaxLength(200)
  local_address: string;
}
