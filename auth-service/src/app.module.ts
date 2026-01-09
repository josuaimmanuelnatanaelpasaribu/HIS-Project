import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloFederationDriver, ApolloFederationDriverConfig } from '@nestjs/apollo';
import { MongooseModule } from '@nestjs/mongoose';
import { JwtModule } from '@nestjs/jwt';
import { AuthResolver } from './auth/auth.resolver';
import { AuthService } from './auth/auth.service';
import { User, UserSchema } from './auth/user.schema';

@Module({
    imports: [
        MongooseModule.forRoot(
            process.env.MONGODB_URI || 'mongodb://mongo:mongo123@localhost:27017/auth_db?authSource=admin'
        ),
        MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
        GraphQLModule.forRoot<ApolloFederationDriverConfig>({
            driver: ApolloFederationDriver,
            autoSchemaFile: {
                federation: 2,
            },
            playground: true,
        }),
        JwtModule.register({
            secret: 'secretKey', // In production use env
            signOptions: { expiresIn: '1h' },
        }),
    ],
    providers: [AuthService, AuthResolver],
})
export class AppModule { }
