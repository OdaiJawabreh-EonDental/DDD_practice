import { ConfigModule as NestConfigModule } from '@nestjs/config';
import { Module } from '@nestjs/common';
import { appConfig, appConfigSchema } from './app.config';
import { databaseConfig, databaseConfigSchema } from './database.config';
import { casheConfig, cashConfigSchema } from './cach.config';

@Module({
	imports: [
		NestConfigModule.forRoot({
			isGlobal: true,
			load: [appConfig, databaseConfig, casheConfig],
			validationSchema: appConfigSchema.concat(databaseConfigSchema).concat(cashConfigSchema),
			validationOptions: {
				abortEarly: false, // this mean this module will handle all config then will return all errors at once
				// but if it is true it will return the first error it faces then stop
			},
		}),
	],
})
export class ConfigModule {}
