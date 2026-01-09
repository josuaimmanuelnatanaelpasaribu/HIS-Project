import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Pasien } from './pasien.entity';
import { PasienService } from './pasien.service';
import { PasienResolver } from './pasien.resolver';

@Module({
    imports: [TypeOrmModule.forFeature([Pasien])],
    providers: [PasienService, PasienResolver],
    exports: [PasienService],
})
export class PasienModule { }
