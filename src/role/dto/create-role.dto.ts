import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, IsInt, IsNotEmpty, IsString, IsUppercase } from 'class-validator';
export class CreateRoleDto {
  @IsString()
  @IsNotEmpty()
  roleName: string;
  
  // system constant key (ex: SUPER_ADMIN)
  @IsString()
  @IsNotEmpty()
  @IsUppercase()
  key: string;

  @IsArray()
 // @ArrayNotEmpty()
  @Type(() => Number) // important for transform: true
  @IsInt({ each: true })
  permissionIds: number[];
}
