import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Doctor, DoctorDocument } from './doctor.schema';
import { CreateDoctorInput, UpdateDoctorInput } from './doctor.input';

@Injectable()
export class DoctorService {
    constructor(
        @InjectModel(Doctor.name) private doctorModel: Model<DoctorDocument>,
    ) { }

    async findAll(): Promise<Doctor[]> {
        const doctors = await this.doctorModel.find().exec();
        return doctors.map(doc => this.toDoctor(doc));
    }

    async findById(id: string): Promise<Doctor> {
        const doctor = await this.doctorModel.findById(id).exec();
        if (!doctor) {
            throw new NotFoundException(`Doctor dengan ID ${id} tidak ditemukan`);
        }
        return this.toDoctor(doctor);
    }

    async findBySpesialisasi(spesialisasi: string): Promise<Doctor[]> {
        const doctors = await this.doctorModel.find({ spesialisasi }).exec();
        return doctors.map(doc => this.toDoctor(doc));
    }

    async create(input: CreateDoctorInput): Promise<Doctor> {
        const created = new this.doctorModel(input);
        const saved = await created.save();
        return this.toDoctor(saved);
    }

    async update(id: string, input: UpdateDoctorInput): Promise<Doctor> {
        const updated = await this.doctorModel
            .findByIdAndUpdate(id, input, { new: true })
            .exec();
        if (!updated) {
            throw new NotFoundException(`Doctor dengan ID ${id} tidak ditemukan`);
        }
        return this.toDoctor(updated);
    }

    async delete(id: string): Promise<boolean> {
        const result = await this.doctorModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new NotFoundException(`Doctor dengan ID ${id} tidak ditemukan`);
        }
        return true;
    }

    // Federation resolver reference
    async resolveReference(reference: { __typename: string; id: string }): Promise<Doctor> {
        return this.findById(reference.id);
    }

    private toDoctor(doc: DoctorDocument): Doctor {
        return {
            id: doc._id.toHexString(),
            nama: doc.nama,
            spesialisasi: doc.spesialisasi,
            jadwal: doc.jadwal,
            createdAt: doc.createdAt,
            updatedAt: doc.updatedAt,
        };
    }
}
