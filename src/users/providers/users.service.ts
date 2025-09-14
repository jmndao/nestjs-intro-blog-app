import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { GetUserParamDto } from '../dtos/get-users-param.dto';
import { AuthService } from 'src/auth/providers/auth.service';
import { Repository } from 'typeorm';
import { User } from '../user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from '../dtos/create-user.dto';
import { CreateUserProvider } from './create-user.provider';

/**
 * Controller class for '/users' API endpoints
 */
@Injectable()
export class UsersService {
  constructor(
    // Injecting auth service
    @Inject(forwardRef(() => AuthService))
    private readonly authService: AuthService,

    // Injecting user repository
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

    // Inject create user provider
    private readonly createUserProvider: CreateUserProvider,
  ) {}

  /**
   * Create a new user
   * @param createUserDto - DTO containing user data
   * @returns The created user
   */
  public async createUser(createUserDto: CreateUserDto) {
    return this.createUserProvider.createUser(createUserDto);
  }

  /**
   * Find all users or filter by parameters
   * @param getUserParamDto - DTO containing user filter parameters
   * @param limit - Number of users to return
   * @param page - Page number for pagination
   * @returns List of users
   */
  public findAll(
    getUserParamDto: GetUserParamDto,
    limit: number,
    page: number,
  ) {
    const isAuthenticated = this.authService.isAuthenticated();
    console.log('User is authenticated: ', isAuthenticated);
    console.log(getUserParamDto, limit, page);

    return [
      { id: 1, firstName: 'John', lastName: 'Doe' },
      { id: 2, firstName: 'Jane', lastName: 'Doe' },
    ];
  }

  /**
   * Find a single user by ID
   * @param id - User ID
   * @returns User object
   */
  public async findOneById(id: number) {
    try {
      const user = await this.usersRepository.findOneBy({ id });

      if (!user) {
        throw new BadRequestException('User not found');
      }

      return user;
    } catch (error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred, please try again later.',
        {
          cause: error,
          description: `Error fetching user with ID ${id}`,
        },
      );
    }
  }

  public async findOneByEmail(email: string) {
    try {
      const user = await this.usersRepository.findOneBy({ email });

      if (!user) {
        throw new UnauthorizedException(
          'User with the provided email not found',
          { description: `Email: ${email}` },
        );
      }

      return user;
    } catch (error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred, please try again later.',
        {
          cause: error,
          description: `Error fetching user with email ${email}`,
        },
      );
    }
  }
}
