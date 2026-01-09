import { InputType, Field } from '@nestjs/graphql';

@InputType()
export class CreateVisitInput {
    @Field()
    pasienId: string;

    @Field()
    doctorId: string;

    @Field()
    keluhan: string;

    @Field({ nullable: true })
    diagnosis?: string;

    @Field({ nullable: true })
    tindakan?: string;
}

@InputType()
export class UpdateVisitInput {
    @Field({ nullable: true })
    keluhan?: string;

    @Field({ nullable: true })
    statusBayar?: string;

    @Field({ nullable: true })
    diagnosis?: string;

    @Field({ nullable: true })
    tindakan?: string;
}
