import { forwardRef, Inject, Injectable } from '@nestjs/common';
import { GetUserParamDto } from '../dtos/get-users-param.dto';
import { AuthService } from 'src/auth/providers/auth.service';
import { Repository } from 'typeorm';
import { User } from '../user.entity';
import { InjectRepository } from '@nestjs/typeorm';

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
    private readonly usersRespository: Repository<User>,
  ) {}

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
  public findOneById(id: string) {
    return { id, firstName: 'John', lastName: 'Doe' };
  }
}
