import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreatePostMetaOptionDto {
  @ApiProperty({
    example: 'meta_description',
    description: 'Key for the meta option',
  })
  @IsString()
  @IsNotEmpty()
  key: string;

  @ApiProperty({
    example: 'This is a sample meta description for my blog post.',
    description: 'Value for the meta option',
  })
  @IsString()
  @IsNotEmpty()
  value: string;
}
