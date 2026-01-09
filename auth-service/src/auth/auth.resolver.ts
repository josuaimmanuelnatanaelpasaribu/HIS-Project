import { Resolver, Mutation, Query, Args, ObjectType, Field } from '@nestjs/graphql';
import { AuthService } from './auth.service';
import { User } from './user.schema';

@ObjectType()
class LoginResponse {
    @Field()
    access_token: string;

    @Field(() => User)
    user: User;
}

@Resolver()
export class AuthResolver {
    constructor(private authService: AuthService) { }

    @Mutation(() => LoginResponse)
    async login(
        @Args('username') username: string,
        @Args('password') pass: string,
    ) {
        return this.authService.login(username, pass);
    }

    @Query(() => String)
    authHealthCheck() {
        return "Auth Service is up and running!";
    }
}
