import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MinLength,
  Matches,
  IsJSON,
  IsUrl,
  IsISO8601,
  ValidateNested,
  MaxLength,
  IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';
import { PostTypeEnum } from '../enums/post-type.enum';
import { PostStatusEnum } from '../enums/post-status.enum';
import { CreateMetaOptionDto } from '../../meta-options/dtos/create-meta-options.dto';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePostDto {
  @ApiProperty({
    example: 'My First Blog Post',
    description: 'Title of the blog post',
  })
  @IsString()
  @MinLength(4)
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @ApiProperty({
    example: 'post',
    description: 'Type of the post, e.g., post, page, story',
    enum: PostTypeEnum,
  })
  @IsEnum(PostTypeEnum)
  @IsNotEmpty()
  postType: PostTypeEnum;

  @ApiProperty({
    description: 'URL-friendly version of the title',
    example: 'my-first-blog-post',
  })
  @IsString()
  @IsNotEmpty()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, {
    message:
      'Slug can only contain lowercase letters, numbers, and hyphens, and cannot start or end with a hyphen.',
  })
  @MaxLength(255)
  slug: string;

  @ApiProperty({
    example: 'draft',
    description: 'Publication status of the post',
    enum: PostStatusEnum,
  })
  @IsEnum(PostStatusEnum)
  @IsNotEmpty()
  status: PostStatusEnum;

  @ApiPropertyOptional({
    example: 'This is the content of my first blog post.',
    description: 'Main content of the blog post',
  })
  @IsOptional()
  @IsString()
  content?: string;

  @ApiPropertyOptional({
    description: "Serialized JSON string representing the post's schema",
    example:
      '{"@context":"https://schema.org","@type":"BlogPosting","headline":"My First Blog Post"}',
  })
  @IsOptional()
  @IsJSON()
  schema?: string;

  @ApiPropertyOptional({
    description: 'URL of the featured image for the post',
    example: 'https://example.com/images/featured-image.jpg',
  })
  @IsOptional()
  @IsUrl()
  @MaxLength(1024)
  featuredImageUrl?: string;

  @ApiProperty({
    description: 'Publication date of the post in ISO 8601 format',
    example: '2023-10-01T10:00:00Z',
  })
  @IsNotEmpty()
  @IsISO8601()
  publishOn: Date;

  @ApiPropertyOptional({
    description: 'List of tags associated with the post',
    example: ['nestjs', 'programming', 'tutorial'],
  })
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  @MinLength(3, { each: true })
  tags?: string[];

  @ApiPropertyOptional({
    description: 'Meta options for the post',
    type: [CreateMetaOptionDto],
    required: false,
  })
  @IsOptional()
  @ValidateNested({ each: true })
  @Type(() => CreateMetaOptionDto)
  metaOptions: CreateMetaOptionDto | null;

  @ApiProperty({
    description: 'ID of the author creating the post',
    required: true,
    example: 1,
  })
  @IsInt()
  @IsNotEmpty()
  authorId: number;
}
