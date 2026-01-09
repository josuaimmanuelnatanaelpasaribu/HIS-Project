import { Resolver, Query, Mutation, Args, ID, ResolveField, Parent } from '@nestjs/graphql';
import { Visit, Pasien, Doctor } from './visit.schema';
import { VisitService } from './visit.service';
import { CreateVisitInput, UpdateVisitInput } from './visit.input';

@Resolver(() => Visit)
export class VisitResolver {
    constructor(private readonly visitService: VisitService) { }

    // ==================== QUERIES ====================

    @Query(() => [Visit], { name: 'visits' })
    async getAllVisits(): Promise<Visit[]> {
        return this.visitService.findAll();
    }

    @Query(() => Visit, { name: 'visitById', nullable: true })
    async getVisitById(@Args('id', { type: () => ID }) id: string): Promise<Visit> {
        return this.visitService.findById(id);
    }

    /**
     * Query yang di-expose untuk MedPay Billing service
     * Provider: MedPay dapat memanggil query ini untuk mendapatkan riwayat kunjungan pasien
     */
    @Query(() => [Visit], { name: 'visitByPatientId' })
    async getVisitsByPatientId(
        @Args('pasienId', { type: () => ID }) pasienId: string,
    ): Promise<Visit[]> {
        return this.visitService.findByPatientId(pasienId);
    }

    @Query(() => [Visit], { name: 'visitsByDoctorId' })
    async getVisitsByDoctorId(
        @Args('doctorId', { type: () => ID }) doctorId: string,
    ): Promise<Visit[]> {
        return this.visitService.findByDoctorId(doctorId);
    }

    // ==================== MUTATIONS ====================

    /**
     * Create visit dengan integrasi MedPay payment check
     * Consumer: Memanggil MedPay gateway untuk cek status pembayaran sebelum menyimpan data
     */
    @Mutation(() => Visit)
    async createVisit(@Args('input') input: CreateVisitInput): Promise<Visit> {
        return this.visitService.create(input);
    }

    @Mutation(() => Visit)
    async updateVisit(
        @Args('id', { type: () => ID }) id: string,
        @Args('input') input: UpdateVisitInput,
    ): Promise<Visit> {
        return this.visitService.update(id, input);
    }

    @Mutation(() => Boolean)
    async deleteVisit(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
        return this.visitService.delete(id);
    }

    @Mutation(() => Visit)
    async updateVisitPaymentStatus(
        @Args('id', { type: () => ID }) id: string,
        @Args('status') status: string,
    ): Promise<Visit> {
        return this.visitService.updatePaymentStatus(id, status);
    }

    // ==================== FEDERATION FIELD RESOLVERS ====================

    /**
     * Federated query: Resolve Pasien from pasienId
     * Ini akan menggunakan Apollo Federation untuk mengambil data Pasien dari pasien-service
     */
    @ResolveField(() => Pasien)
    pasien(@Parent() visit: Visit): { __typename: string; id: string } {
        return { __typename: 'Pasien', id: visit.pasienId };
    }

    /**
     * Federated query: Resolve Doctor from doctorId
     * Ini akan menggunakan Apollo Federation untuk mengambil data Doctor dari doctor-service
     */
    @ResolveField(() => Doctor)
    doctor(@Parent() visit: Visit): { __typename: string; id: string } {
        return { __typename: 'Doctor', id: visit.doctorId };
    }
}
