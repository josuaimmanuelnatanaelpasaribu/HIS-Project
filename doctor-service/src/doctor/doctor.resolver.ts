import { Resolver, Query, Mutation, Args, ID, ResolveReference } from '@nestjs/graphql';
import { Doctor } from './doctor.schema';
import { DoctorService } from './doctor.service';
import { CreateDoctorInput, UpdateDoctorInput } from './doctor.input';

@Resolver(() => Doctor)
export class DoctorResolver {
    constructor(private readonly doctorService: DoctorService) { }

    // ==================== QUERIES ====================

    @Query(() => [Doctor], { name: 'doctors' })
    async getAllDoctors(): Promise<Doctor[]> {
        return this.doctorService.findAll();
    }

    @Query(() => Doctor, { name: 'doctorById', nullable: true })
    async getDoctorById(@Args('id', { type: () => ID }) id: string): Promise<Doctor> {
        return this.doctorService.findById(id);
    }

    @Query(() => [Doctor], { name: 'doctorsBySpesialisasi' })
    async getDoctorsBySpesialisasi(
        @Args('spesialisasi') spesialisasi: string,
    ): Promise<Doctor[]> {
        return this.doctorService.findBySpesialisasi(spesialisasi);
    }

    // ==================== MUTATIONS ====================

    @Mutation(() => Doctor)
    async createDoctor(@Args('input') input: CreateDoctorInput): Promise<Doctor> {
        return this.doctorService.create(input);
    }

    @Mutation(() => Doctor)
    async updateDoctor(
        @Args('id', { type: () => ID }) id: string,
        @Args('input') input: UpdateDoctorInput,
    ): Promise<Doctor> {
        return this.doctorService.update(id, input);
    }

    @Mutation(() => Boolean)
    async deleteDoctor(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
        return this.doctorService.delete(id);
    }

    // ==================== FEDERATION REFERENCE ====================

    @ResolveReference()
    async resolveReference(reference: { __typename: string; id: string }): Promise<Doctor> {
        return this.doctorService.resolveReference(reference);
    }
}
