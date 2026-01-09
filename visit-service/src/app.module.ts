import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloFederationDriver, ApolloFederationDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { HttpModule } from '@nestjs/axios';
import { VisitModule } from './visit/visit.module';

@Module({
    imports: [
        MongooseModule.forRoot(
            process.env.MONGODB_URI || 'mongodb://mongo:mongo123@localhost:27017/visit_db?authSource=admin'
        ),
        HttpModule,
        GraphQLModule.forRoot<ApolloFederationDriverConfig>({
            driver: ApolloFederationDriver,
            autoSchemaFile: {
                federation: 2,
            },
            playground: true,
        }),
        VisitModule,
    ],
})
export class AppModule { }
