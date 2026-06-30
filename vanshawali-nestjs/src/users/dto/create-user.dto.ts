import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Matches,
} from 'class-validator';

export class CreateUserDto {

  @IsNotEmpty()
  @IsString()
  full_name: string;

  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @Matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    {
      message:
        'Password must contain minimum 8 characters, one uppercase letter, one lowercase letter, one number and one special character',
    },
  )
  password: string;

  @IsString()
  mobile_number: string;

  @IsString()
  gender: string;

  @IsString()
  date_of_birth: string;

  @IsString()
  village_id: string;

  @IsString()
  gotra: string;
}