import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pasien } from './pasien.entity';
import { CreatePasienInput, UpdatePasienInput } from './pasien.input';

@Injectable()
export class PasienService {
    constructor(
        @InjectRepository(Pasien)
        private pasienRepository: Repository<Pasien>,
    ) { }

    async findAll(): Promise<Pasien[]> {
        return this.pasienRepository.find();
    }

    async findById(id: string): Promise<Pasien> {
        const pasien = await this.pasienRepository.findOne({ where: { id } });
        if (!pasien) {
            throw new NotFoundException(`Pasien dengan ID ${id} tidak ditemukan`);
        }
        return pasien;
    }

    async findByNik(nik: string): Promise<Pasien> {
        const pasien = await this.pasienRepository.findOne({ where: { nik } });
        if (!pasien) {
            throw new NotFoundException(`Pasien dengan NIK ${nik} tidak ditemukan`);
        }
        return pasien;
    }

    async create(input: CreatePasienInput): Promise<Pasien> {
        const pasien = this.pasienRepository.create(input);
        return this.pasienRepository.save(pasien);
    }

    async update(id: string, input: UpdatePasienInput): Promise<Pasien> {
        const pasien = await this.findById(id);
        Object.assign(pasien, input);
        return this.pasienRepository.save(pasien);
    }

    async delete(id: string): Promise<boolean> {
        const pasien = await this.findById(id);
        await this.pasienRepository.remove(pasien);
        return true;
    }

    // Federation resolver reference
    async resolveReference(reference: { __typename: string; id: string }): Promise<Pasien> {
        return this.findById(reference.id);
    }
}
