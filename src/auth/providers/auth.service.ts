import {
  forwardRef,
  Inject,
  Injectable,
  InternalServerErrorException,
  UnauthorizedException,
} from '@nestjs/common';
import { UsersService } from 'src/users/providers/users.service';
import { SignInDto } from '../dtos/signin.dto';
import { HashingProvider } from './hashing.provider';

@Injectable()
export class AuthService {
  constructor(
    // Injecting user service
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,

    // Inject hashing provider
    private readonly hashingProvider: HashingProvider,
  ) {}

  public async login(signInDto: SignInDto) {
    try {
      const user = await this.usersService.findOneByEmail(signInDto.email);

      const isPasswordValid = await this.hashingProvider.comparePassword(
        signInDto.password,
        user.password,
      );

      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials', {
          description: 'The provided credentials are incorrect',
        });
      }

      // In a real application, you would generate and return a JWT or session here
      return { message: 'Login successful', userId: user.id };
    } catch (error) {
      throw new InternalServerErrorException(
        'An unexpected error occurred, please try again later.',
        { cause: error, description: 'Error during login process' },
      );
    }
  }

  public isAuthenticated() {
    return true;
  }
}
