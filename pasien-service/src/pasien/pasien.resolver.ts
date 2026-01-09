import { Resolver, Query, Mutation, Args, ID, ResolveReference } from '@nestjs/graphql';
import { Pasien } from './pasien.entity';
import { PasienService } from './pasien.service';
import { CreatePasienInput, UpdatePasienInput } from './pasien.input';

@Resolver(() => Pasien)
export class PasienResolver {
    constructor(private readonly pasienService: PasienService) { }

    // ==================== QUERIES ====================

    @Query(() => [Pasien], { name: 'pasiens' })
    async getAllPasiens(): Promise<Pasien[]> {
        return this.pasienService.findAll();
    }

    @Query(() => Pasien, { name: 'pasienById', nullable: true })
    async getPasienById(@Args('id', { type: () => ID }) id: string): Promise<Pasien> {
        return this.pasienService.findById(id);
    }

    @Query(() => Pasien, { name: 'pasienByNik', nullable: true })
    async getPasienByNik(@Args('nik') nik: string): Promise<Pasien> {
        return this.pasienService.findByNik(nik);
    }

    // ==================== MUTATIONS ====================

    @Mutation(() => Pasien)
    async createPasien(@Args('input') input: CreatePasienInput): Promise<Pasien> {
        return this.pasienService.create(input);
    }

    @Mutation(() => Pasien)
    async updatePasien(
        @Args('id', { type: () => ID }) id: string,
        @Args('input') input: UpdatePasienInput,
    ): Promise<Pasien> {
        return this.pasienService.update(id, input);
    }

    @Mutation(() => Boolean)
    async deletePasien(@Args('id', { type: () => ID }) id: string): Promise<boolean> {
        return this.pasienService.delete(id);
    }

    // ==================== FEDERATION REFERENCE ====================

    @ResolveReference()
    async resolveReference(reference: { __typename: string; id: string }): Promise<Pasien> {
        return this.pasienService.resolveReference(reference);
    }
}
