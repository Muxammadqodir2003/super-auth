import { IsString, IsOptional, Min, IsEmail, Max } from 'class-validator';

export class RegisterUserDto {
  @IsEmail()
  email: string;

  @IsString()
  firstName: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsString()
  password: string;

  @IsOptional()
  @IsString()
  bio?: string;
}
