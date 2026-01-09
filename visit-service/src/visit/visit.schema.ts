import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Directive } from '@nestjs/graphql';

export type VisitDocument = Visit & Document;

// Federated types - extended from other services
@ObjectType()
@Directive('@key(fields: "id")')
@Directive('@extends')
export class Pasien {
    @Field(() => ID)
    @Directive('@external')
    id: string;
}

@ObjectType()
@Directive('@key(fields: "id")')
@Directive('@extends')
export class Doctor {
    @Field(() => ID)
    @Directive('@external')
    id: string;
}

// Main Visit type
@ObjectType()
@Schema({ timestamps: true })
export class Visit {
    @Field(() => ID)
    id: string;

    @Field(() => ID)
    @Prop({ required: true })
    pasienId: string;

    @Field(() => ID)
    @Prop({ required: true })
    doctorId: string;

    @Field()
    @Prop({ required: true })
    keluhan: string;

    @Field({ nullable: true })
    @Prop({ default: 'PENDING' })
    statusBayar: string;

    @Field(() => Pasien, { nullable: true })
    pasien?: Pasien;

    @Field(() => Doctor, { nullable: true })
    doctor?: Doctor;

    @Field({ nullable: true })
    @Prop()
    diagnosis?: string;

    @Field({ nullable: true })
    @Prop()
    tindakan?: string;

    @Field({ nullable: true })
    createdAt?: Date;

    @Field({ nullable: true })
    updatedAt?: Date;
}

export const VisitSchema = SchemaFactory.createForClass(Visit);

// Virtual for id
VisitSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

VisitSchema.set('toJSON', { virtuals: true });
VisitSchema.set('toObject', { virtuals: true });
