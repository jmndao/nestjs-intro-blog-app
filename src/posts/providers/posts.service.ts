import { Injectable } from '@nestjs/common';
import { UsersService } from 'src/users/providers/users.service';
import { Repository } from 'typeorm';
import { Post } from '../post.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreatePostDto } from '../dtos/create-post.dto';

@Injectable()
export class PostsService {
  constructor(
    // Injecting users service
    private readonly usersService: UsersService,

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
    // Create and save the post
    let newPost = this.postsRepository.create(createPostDto);
    newPost = await this.postsRepository.save(newPost);

    return newPost;
  }

  public async findAll(userId: string) {
    const user = this.usersService.findOneById(userId);

    console.log('User found in posts service: ', user);

    const posts = await this.postsRepository.find({
      relations: {
        metaOptions: true,
      },
    });
    return posts;
  }

  public async delete(postId: number) {
    await this.postsRepository.delete(postId);

    return { postId, deleted: true, message: 'Post deleted successfully' };
  }
}
