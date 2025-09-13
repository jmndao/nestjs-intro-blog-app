import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsJSON,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateTagDto {
  @ApiProperty({
    example: 'technology',
    description: 'The name of the tag',
  })
  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(80)
  name: string;

  @ApiProperty({
    example: 'technology',
    description: 'URL-friendly version of the tag name',
  })
  @IsNotEmpty()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message:
      'Slug can only contain lowercase letters, numbers, and hyphens, and cannot start or end with a hyphen.',
  })
  @MaxLength(255)
  slug: string;

  @ApiPropertyOptional({
    example: 'A tag for technology-related posts',
    description: 'A brief description of the tag',
    required: false,
  })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiPropertyOptional({
    example:
      '{"type":"object","properties":{"key":{"type":"string"},"value":{"type":"string"}}}',
    description: 'A JSON schema defining the structure of the tag',
    required: false,
  })
  @IsOptional()
  @IsJSON()
  schema?: string;

  @ApiPropertyOptional({
    example: 'https://example.com/images/technology.png',
    description: 'URL of the featured image for the tag',
    required: false,
  })
  @IsOptional()
  @IsUrl()
  @MaxLength(1024)
  featuredImageUrl?: string;
}
