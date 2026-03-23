import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export enum BidCategory {
  ONLINE = 'online',
  OFFLINE = 'offline',
  BOTH = 'both',
}

export class CreateBidTypeDto {
  @IsString()
  @IsNotEmpty()
  bidType: string;

  @IsEnum(BidCategory, {
    message: 'bidCategory must be either online, offline, or both',
  })
  @IsNotEmpty()
  bidCategory: string;
}