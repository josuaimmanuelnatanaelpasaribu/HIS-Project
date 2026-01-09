import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { ObjectType, Field, ID, Directive } from '@nestjs/graphql';

export type DoctorDocument = Doctor & Document;

@ObjectType()
@Directive('@key(fields: "id")')
@Schema({ timestamps: true })
export class Doctor {
    @Field(() => ID)
    id: string;

    @Field()
    @Prop({ required: true })
    nama: string;

    @Field()
    @Prop({ required: true })
    spesialisasi: string;

    @Field(() => [String], { nullable: true })
    @Prop({ type: [String], default: [] })
    jadwal: string[];

    @Field({ nullable: true })
    createdAt?: Date;

    @Field({ nullable: true })
    updatedAt?: Date;
}

export const DoctorSchema = SchemaFactory.createForClass(Doctor);

// Virtual for id
DoctorSchema.virtual('id').get(function () {
    return this._id.toHexString();
});

DoctorSchema.set('toJSON', { virtuals: true });
DoctorSchema.set('toObject', { virtuals: true });
