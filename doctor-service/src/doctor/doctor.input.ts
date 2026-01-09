import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateDoctorInput {
    @Field()
    nama: string;

    @Field()
    spesialisasi: string;

    @Field(() => [String], { nullable: true })
    jadwal?: string[];
}

@InputType()
export class UpdateDoctorInput {
    @Field({ nullable: true })
    nama?: string;

    @Field({ nullable: true })
    spesialisasi?: string;

    @Field(() => [String], { nullable: true })
    jadwal?: string[];
}
