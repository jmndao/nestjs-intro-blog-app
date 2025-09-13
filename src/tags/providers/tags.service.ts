import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { Tag } from '../tag.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTagDto } from '../dtos/create-tag.dto';

@Injectable()
export class TagsService {
  constructor(
    // Injecting tag repository
    @InjectRepository(Tag)
    private readonly tagsRepository: Repository<Tag>,
  ) {}

  /**
   * Create a new tag
   * @param createTagDto - DTO containing tag data
   * @returns The created tag
   */
  public async createTag(createTagDto: CreateTagDto) {
    const newTag = this.tagsRepository.create(createTagDto);
    return await this.tagsRepository.save(newTag);
  }

  /**
   * Find multiple tags by their IDs
   * @param tagIds - Array of tag IDs
   * @returns Array of tags matching the provided IDs
   */
  public async findMultipleByIds(tagIds: number[]) {
    return await this.tagsRepository.find({
      where: {
        id: In(tagIds),
      },
    });
  }

  /**
   * Delete a tag by its ID
   * @param id - ID of the tag to be deleted
   * @returns Result of the deletion operation
   */
  public async delete(id: number) {
    const tag = await this.tagsRepository.findOneBy({ id });
    if (!tag) {
      return { message: 'Tag not found' };
    }
    await this.tagsRepository.remove(tag);
    return { message: 'Tag deleted successfully' };
  }

  /**
   * Soft delete a tag by its ID
   * @param id - ID of the tag to be soft-deleted
   * @returns Result of the soft deletion operation
   */
  public async softDelete(id: number) {
    const tag = await this.tagsRepository.findOneBy({ id });
    if (!tag) {
      return { message: 'Tag not found' };
    }

    await this.tagsRepository.softRemove(tag);
    return { message: 'Tag soft-deleted successfully' };
  }
}
