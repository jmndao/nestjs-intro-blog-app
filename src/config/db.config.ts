import { registerAs } from '@nestjs/config';

export default registerAs('db', () => ({
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  username: process.env.DB_USERNAME || 'nestjs_user',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE || 'nestjs-blog',
  synchronize: process.env.DB_SYNC === 'true' || false,
  autoLoadEntities: process.env.DB_AUTOLOAD === 'true' || true,
}));
