import { Injectable } from '@nestjs/common';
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
    const author = await this.usersService.findOneById(createPostDto.authorId);

    if (!author) {
      return { message: 'Author not found' };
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
  }

  public async findAll(userId: number) {
    const user = await this.usersService.findOneById(userId);

    console.log('User found in posts service: ', user);

    const posts = await this.postsRepository.find({
      relations: {
        metaOptions: true,
        author: true,
      },
    });
    return posts;
  }

  public async update(patchPostDto: PatchPostDto) {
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
  }

  public async delete(postId: number) {
    await this.postsRepository.delete(postId);

    return { postId, deleted: true, message: 'Post deleted successfully' };
  }
}
