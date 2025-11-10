import { registerAs, ConfigType } from '@nestjs/config';
import * as Joi from 'joi';

// this is what i need to implement the current conig here i want to add cache config
interface ICashConfig {
	readonly redisHost: string;
	readonly redisPort: number;
	readonly redisTTL: number;
}

// create and export the cache config
export const casheConfig = registerAs<ICashConfig>('cache', () => ({
	redisHost: process.env.REDIS_HOST || 'localhost',
	redisPort: parseInt(process.env.REDIS_PORT ?? '', 10) || 6379,
	redisTTL: parseInt(process.env.REDIS_TTL ?? '', 10) || 300,
}));

// validation schema using joi
export const cashConfigSchema = Joi.object({
	REDIS_HOST: Joi.string().default('localhost'),
	REDIS_PORT: Joi.number().default(6379),
	REDIS_TTL: Joi.number().default(300),
});

// export the interface type to check the type in the correct module
export type CashConfigType = ConfigType<typeof casheConfig>;
