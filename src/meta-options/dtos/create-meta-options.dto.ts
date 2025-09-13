import { ApiProperty } from '@nestjs/swagger';
import { IsJSON, IsNotEmpty } from 'class-validator';

export class CreateMetaOptionDto {
  @ApiProperty({
    example:
      '{"key":"description","value":"This is a sample meta description."}',
    description: 'A JSON string representing a meta option key-value pair',
  })
  @IsNotEmpty()
  @IsJSON()
  metaValue: string;
}
