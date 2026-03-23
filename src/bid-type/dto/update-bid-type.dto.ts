import { IsString, IsEnum, IsOptional } from 'class-validator';

export enum BidCategory {
  ONLINE = 'online',
  OFFLINE = 'offline',
  BOTH = 'both',
}

export class UpdateBidTypeDto {
  @IsString()
  @IsOptional()
  bidType?: string;

  @IsEnum(BidCategory, {
    message: 'bidCategory must be either online, offline, or both',
  })
  @IsOptional()
  bidCategory?: string;
}