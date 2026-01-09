import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloFederationDriver, ApolloFederationDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { DoctorModule } from './doctor/doctor.module';

@Module({
    imports: [
        MongooseModule.forRoot(
            process.env.MONGODB_URI || 'mongodb://mongo:mongo123@localhost:27017/doctor_db?authSource=admin'
        ),
        GraphQLModule.forRoot<ApolloFederationDriverConfig>({
            driver: ApolloFederationDriver,
            autoSchemaFile: {
                federation: 2,
            },
            playground: true,
        }),
        DoctorModule,
    ],
})
export class AppModule { }
