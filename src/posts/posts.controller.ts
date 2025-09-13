import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { PostsService } from './providers/posts.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreatePostDto } from './dtos/create-post.dto';
import { PatchPostDto } from './dtos/patch-post.dto';

@Controller('posts')
@ApiTags('Posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  /**
   * Endpoint to get posts for a specific user.
   * @param userId - ID of the user whose posts are to be fetched.
   * @returns List of posts associated with the specified user.
   */
  @ApiOperation({
    summary: 'Get posts for a specific user',
  })
  @ApiResponse({
    status: 200,
    description: 'The posts have been successfully fetched.',
  })
  @Get('{:userId}')
  public getPosts(@Param('userId') userId: string) {
    return this.postsService.findAll(userId);
  }

  /**
   * Endpoint to create a new post.
   * @param createPostDto - Data Transfer Object containing post data.
   * @returns Result of the post creation process.
   */
  @ApiOperation({
    summary: 'Create a new post',
  })
  @ApiResponse({
    status: 201,
    description: 'You get 201 on successful creation of post',
  })
  @Post()
  public createPost(@Body() createPostDto: CreatePostDto) {
    return this.postsService.create(createPostDto);
  }

  @ApiOperation({
    summary: 'Update an existing post',
  })
  @ApiResponse({
    status: 200,
    description: 'You get 200 on successful update of post',
  })
  @Patch()
  public updatePost(@Body() patchPostDto: PatchPostDto) {
    console.log(patchPostDto);
    return 'Post updated!';
  }

  /**
   * Endpoint to delete a post by its ID.
   * @param postId - ID of the post to be deleted.
   * @returns Result of the post deletion process.
   */
  @ApiOperation({
    summary: 'Delete a post',
  })
  @ApiResponse({
    status: 200,
    description: 'You get 200 on successful deletion of post',
  })
  @Delete('{:postId}')
  public deletePost(@Param('postId') postId: number) {
    return this.postsService.delete(postId);
  }
}
