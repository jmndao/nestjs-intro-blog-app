import * as Joi from 'joi';

export default Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test', 'staging')
    .default('development'),
  PORT: Joi.number().default(3000),

  DB_HOST: Joi.string().default('localhost'),
  DB_PORT: Joi.number().default(5432),
  DB_USERNAME: Joi.string().default('nestjs_user'),
  DB_PASSWORD: Joi.string().required(),
  DB_DATABASE: Joi.string().default('nestjs-blog'),
  DB_SYNC: Joi.boolean().default(true),
  DB_AUTOLOAD: Joi.boolean().default(true),
});
