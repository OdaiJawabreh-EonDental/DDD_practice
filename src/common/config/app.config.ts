import { registerAs, ConfigType } from '@nestjs/config';
import * as Joi from 'joi';

// this is what I need to implement the current config here I want to add app config
interface IAppConfig {
	readonly nodeEnv: 'development' | 'production' | 'test';
	readonly httpPort: number;
	readonly grpcURL: string;
}

// create and export the config
export const appConfig = registerAs<IAppConfig>('app', () => ({
	nodeEnv: (process.env.NODE_ENV as IAppConfig['nodeEnv']) || 'development',
	httpPort: parseInt(process.env.HTTP_PORT ?? '', 10) || 80,
	grpcURL: process.env.GRPC_URL || 'localhost:8080',
}));

// export the validation by using joi
export const appConfigSchema = Joi.object({
	NODE_ENV: Joi.string().valid('development', 'production', 'test').default('development'),
	HTTP_PORT: Joi.number().default(80),
	GRPC_URL: Joi.string().default('localhost:8080'),
});

// then I want to export the interface type to check the type in the correct module.
export type AppConfigType = ConfigType<typeof appConfig>;
