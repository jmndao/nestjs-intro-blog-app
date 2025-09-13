import { Body, Controller, Delete, Param, Post } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { TagsService } from './providers/tags.service';
import { CreateTagDto } from './dtos/create-tag.dto';

@Controller('tags')
@ApiTags('tags')
export class TagsController {
  constructor(
    // Injecting tags service
    private readonly tagsService: TagsService,
  ) {}

  /**
   * Create a new tag
   * @param createTagDto - DTO containing tag data
   * @returns The created tag
   */
  @ApiOperation({ summary: 'Create a new tag' })
  @ApiResponse({ status: 201, description: 'The tag has been created.' })
  @Post()
  public createTag(@Body() createTagDto: CreateTagDto) {
    return this.tagsService.createTag(createTagDto);
  }

  /**
   * Delete a tag by its ID
   * @param id - ID of the tag to be deleted
   * @returns Result of the deletion operation
   */
  @ApiOperation({ summary: 'Delete a tag by its ID' })
  @ApiResponse({ status: 200, description: 'The tag has been deleted.' })
  @Delete(':id')
  public deleteTag(@Param('id') id: number) {
    return this.tagsService.delete(id);
  }

  /**
   * Soft delete a tag by its ID
   * @param id - ID of the tag to be soft-deleted
   * @returns Result of the soft deletion operation
   */
  @ApiOperation({ summary: 'Soft delete a tag by its ID' })
  @ApiResponse({ status: 200, description: 'The tag has been soft-deleted.' })
  @Delete('soft/:id')
  public softDeleteTag(@Param('id') id: number) {
    return this.tagsService.softDelete(id);
  }
}
