import { Type } from 'class-transformer';
import { IsArray, IsInt, IsOptional, IsString, IsUppercase, MinLength } from 'class-validator';

export class UpdateRoleDto {
  @IsOptional()
  @IsString()
  roleName?: string;

  @IsOptional()
  @IsString()
  @IsUppercase()
  key?: string;

  @IsOptional()
  @IsArray()
  @Type(() => Number)
  @IsInt({ each: true })
  permissionIds?: number[];
}
