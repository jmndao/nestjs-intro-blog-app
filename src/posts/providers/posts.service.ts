import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';
import { UsersService } from 'src/users/providers/users.service';
import { Repository } from 'typeorm';
import { Post } from '../post.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePostDto } from '../dtos/create-post.dto';
import { TagsService } from 'src/tags/providers/tags.service';
import { Tag } from 'src/tags/tag.entity';
import { PatchPostDto } from '../dtos/patch-post.dto';

@Injectable()
export class PostsService {
  constructor(
    // Injecting users service
    private readonly usersService: UsersService,

    // Injecting tags service
    private readonly tagsService: TagsService,

    // Injecting post repository
    @InjectRepository(Post)
    private readonly postsRepository: Repository<Post>,
  ) {}

  /**
   * Create a new post
   * @param createPostDto - DTO containing post data
   * @returns The created post
   */
  public async create(createPostDto: CreatePostDto) {
    try {
      const author = await this.usersService.findOneById(
        createPostDto.authorId,
      );

      if (!author) {
        throw new BadRequestException('Author not found', {
          description: `User with ID ${createPostDto.authorId} does not exist`,
        });
      }

      // If tags are provided, fetch the tag entities
      let tags: Tag[] = [];
      if (createPostDto.tags && createPostDto.tags.length > 0) {
        tags = await this.tagsService.findMultipleByIds(createPostDto.tags);
        if (tags.length !== createPostDto.tags.length) {
          return { message: 'One or more tags not found' };
        }
      }

      // Create and save the post
      let newPost = this.postsRepository.create({
        ...createPostDto,
        author,
        tags,
      });
      newPost = await this.postsRepository.save(newPost);

      return newPost;
    } catch (error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred, please try again later.',
        { cause: error, description: 'Error creating new post' },
      );
    }
  }

  public async findAll(userId: number) {
    try {
      const user = await this.usersService.findOneById(userId);

      if (!user) {
        throw new BadRequestException('User not found', {
          description: `User with ID ${userId} does not exist`,
        });
      }

      const posts = await this.postsRepository.find({
        relations: {
          metaOptions: true,
          author: true,
        },
      });
      return posts;
    } catch (error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred, please try again later.',
        {
          cause: error,
          description: `Error fetching posts for user ID ${userId}`,
        },
      );
    }
  }

  public async update(patchPostDto: PatchPostDto) {
    try {
      const post = await this.postsRepository.findOne({
        where: { id: patchPostDto.id },
        relations: {
          tags: true,
        },
      });

      if (!post) {
        return { message: 'Post not found' };
      }

      // If tags are provided, fetch the tag entities
      let tags: Tag[] = post.tags; // Keep existing tags by default
      if (patchPostDto.tags && patchPostDto.tags.length > 0) {
        tags = await this.tagsService.findMultipleByIds(patchPostDto.tags);
        if (tags.length !== patchPostDto.tags.length) {
          return { message: 'One or more tags not found' };
        }
      }

      const updatedPost = Object.assign(post, { ...patchPostDto, tags });
      return await this.postsRepository.save(updatedPost);
    } catch (error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred, please try again later.',
        { cause: error, description: 'Error updating post' },
      );
    }
  }

  public async delete(postId: number) {
    try {
      await this.postsRepository.delete(postId);

      return { postId, deleted: true, message: 'Post deleted successfully' };
    } catch (error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred, please try again later.',
        { cause: error, description: 'Error deleting post' },
      );
    }
  }
}
