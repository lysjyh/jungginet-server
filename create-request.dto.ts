import { Type } from 'class-transformer';
import { IsArray, IsDateString, IsInt, IsNotEmpty, IsPositive, Min, ValidateNested } from 'class-validator';

class ItemDto {
  @IsInt() equipment_id: number;
  @IsNotEmpty() equip_name: string;
  @IsInt() @IsPositive() qty: number;
  @IsInt() @Min(0) unit_price: number;
}

export class CreateRequestDto {
  @IsInt() company_id: number;
  @IsInt() site_id: number;
  @IsDateString() scheduled_at: string; // ISO
  @IsArray() @ValidateNested({ each: true }) @Type(() => ItemDto)
  items: ItemDto[];
}
