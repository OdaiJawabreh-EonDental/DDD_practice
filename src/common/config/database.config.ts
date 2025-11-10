import { registerAs, ConfigType } from '@nestjs/config';
import * as Joi from 'joi';

// this is what i need to implement the current conig here i want to add database config
interface IdbConfig {
	readonly dbHost: string;
	readonly dbPort: number;
	readonly dbUser: string;
	readonly dbPassword: string;
	readonly dbName: string;
	readonly poolSize: number;
}

// create and export the database config
export const databaseConfig = registerAs<IdbConfig>('db', () => ({
	dbHost: process.env.DB_HOST || 'localhost',
	dbPort: parseInt(process.env.DB_PORT ?? '', 10) || 5432,
	dbUser: process.env.DB_USERNAME || 'postgres',
	dbPassword: process.env.DB_PASSWORD || '0000',
	dbName: process.env.DB_NAME || 'dddPractice',
	poolSize: parseInt(process.env.DB_POOL_SIZE ?? '', 10) || 10,
}));

// validation schema using joi
export const databaseConfigSchema = Joi.object({
	DB_HOST: Joi.string().default('localhost'),
	DB_PORT: Joi.number().default(5432),
	DB_USERNAME: Joi.string().default('postgres'),
	DB_PASSWORD: Joi.string().default('0000'),
	DB_NAME: Joi.string().default('dddPractice'),
	DB_POOL_SIZE: Joi.number().default(10),
});

// export the interface type to check the type in the correct module
export type DatabaseConfigType = ConfigType<typeof databaseConfig>;
