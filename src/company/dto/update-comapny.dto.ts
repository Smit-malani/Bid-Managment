import { IsString, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';

export class UpdateCompanyDto {
  @IsString()
  @IsNotEmpty()
  companyName?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}