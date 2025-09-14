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
import { JwtService } from '@nestjs/jwt';
import type { ConfigType } from '@nestjs/config';
import jwtConfig from '../config/jwt.config';

@Injectable()
export class AuthService {
  constructor(
    // Injecting user service
    @Inject(forwardRef(() => UsersService))
    private readonly usersService: UsersService,

    // Inject hashing provider
    private readonly hashingProvider: HashingProvider,

    // Inject JWT service
    private readonly jwtService: JwtService,

    // Inject JWT Configuration
    @Inject(jwtConfig.KEY)
    private readonly jwtCfg: ConfigType<typeof jwtConfig>,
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

      const payload = { sub: user.id, email: user.email };
      const accessToken = await this.jwtService.signAsync(payload, {
        secret: this.jwtCfg.secret,
        audience: this.jwtCfg.audience,
        issuer: this.jwtCfg.issuer,
        expiresIn: this.jwtCfg.accessTokenTtl,
      });

      return {
        accessToken,
        tokenType: 'Bearer',
        expiresIn: this.jwtCfg.accessTokenTtl,
      };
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
