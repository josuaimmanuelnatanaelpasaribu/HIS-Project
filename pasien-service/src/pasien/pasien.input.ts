import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreatePasienInput {
    @Field()
    nama: string;

    @Field()
    nik: string;

    @Field({ nullable: true })
    alamat?: string;
}

@InputType()
export class UpdatePasienInput {
    @Field({ nullable: true })
    nama?: string;

    @Field({ nullable: true })
    nik?: string;

    @Field({ nullable: true })
    alamat?: string;
}
