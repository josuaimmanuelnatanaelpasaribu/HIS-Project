import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { Visit, VisitDocument } from './visit.schema';
import { CreateVisitInput, UpdateVisitInput } from './visit.input';

@Injectable()
export class VisitService {
    constructor(
        @InjectModel(Visit.name) private visitModel: Model<VisitDocument>,
        private readonly httpService: HttpService,
    ) { }

    async findAll(): Promise<Visit[]> {
        const visits = await this.visitModel.find().exec();
        return visits.map(doc => this.toVisit(doc));
    }

    async findById(id: string): Promise<Visit> {
        const visit = await this.visitModel.findById(id).exec();
        if (!visit) {
            throw new NotFoundException(`Visit dengan ID ${id} tidak ditemukan`);
        }
        return this.toVisit(visit);
    }

    async findByPatientId(pasienId: string): Promise<Visit[]> {
        const visits = await this.visitModel.find({ pasienId }).exec();
        return visits.map(doc => this.toVisit(doc));
    }

    async findByDoctorId(doctorId: string): Promise<Visit[]> {
        const visits = await this.visitModel.find({ doctorId }).exec();
        return visits.map(doc => this.toVisit(doc));
    }

    /**
     * Create a new visit with MedPay payment check integration
     * Calls MedPay gateway to verify patient payment status before creating visit
     */
    async create(input: CreateVisitInput): Promise<Visit> {
        // ==================== INTEGRATION: MedPay Payment Check ====================
        // Check payment status from MedPay service before creating visit
        const paymentCheckEnabled = process.env.MEDPAY_GATEWAY_URL || false;

        if (paymentCheckEnabled) {
            try {
                const medpayUrl = process.env.MEDPAY_GATEWAY_URL || 'http://medpay-gateway:4000/graphql';

                const query = `
          query CheckPayment($nim: String!) {
            checkPayment(nim: $nim) {
              status
            }
          }
        `;

                const response = await firstValueFrom(
                    this.httpService.post(medpayUrl, {
                        query,
                        variables: { nim: input.pasienId },
                    }),
                );

                const paymentData = response.data?.data?.checkPayment;

                if (paymentData && paymentData.status === 'UNPAID') {
                    throw new BadRequestException('Pasien memiliki tunggakan di MedPay. Silakan selesaikan pembayaran terlebih dahulu.');
                }
            } catch (error) {
                // If MedPay is not reachable, log warning but allow visit creation
                // In production, you might want to fail closed instead
                if (error instanceof BadRequestException) {
                    throw error;
                }
                console.warn('MedPay service tidak dapat dihubungi:', error.message);
                console.warn('Melanjutkan pembuatan visit tanpa pengecekan pembayaran...');
            }
        }

        // Create the visit
        const visit = new this.visitModel({
            ...input,
            statusBayar: 'PENDING',
        });

        const saved = await visit.save();
        return this.toVisit(saved);
    }

    async update(id: string, input: UpdateVisitInput): Promise<Visit> {
        const updated = await this.visitModel
            .findByIdAndUpdate(id, input, { new: true })
            .exec();
        if (!updated) {
            throw new NotFoundException(`Visit dengan ID ${id} tidak ditemukan`);
        }
        return this.toVisit(updated);
    }

    async delete(id: string): Promise<boolean> {
        const result = await this.visitModel.findByIdAndDelete(id).exec();
        if (!result) {
            throw new NotFoundException(`Visit dengan ID ${id} tidak ditemukan`);
        }
        return true;
    }

    async updatePaymentStatus(id: string, status: string): Promise<Visit> {
        const updated = await this.visitModel
            .findByIdAndUpdate(id, { statusBayar: status }, { new: true })
            .exec();
        if (!updated) {
            throw new NotFoundException(`Visit dengan ID ${id} tidak ditemukan`);
        }
        return this.toVisit(updated);
    }

    private toVisit(doc: VisitDocument): Visit {
        return {
            id: doc._id.toHexString(),
            pasienId: doc.pasienId,
            doctorId: doc.doctorId,
            keluhan: doc.keluhan,
            statusBayar: doc.statusBayar,
            diagnosis: doc.diagnosis,
            tindakan: doc.tindakan,
            createdAt: doc.createdAt,
            updatedAt: doc.updatedAt,
        };
    }
}
