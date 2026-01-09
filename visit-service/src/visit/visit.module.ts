import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { HttpModule } from '@nestjs/axios';
import { Visit, VisitSchema } from './visit.schema';
import { VisitService } from './visit.service';
import { VisitResolver } from './visit.resolver';

@Module({
    imports: [
        MongooseModule.forFeature([{ name: Visit.name, schema: VisitSchema }]),
        HttpModule.register({
            timeout: 5000,
            maxRedirects: 5,
        }),
    ],
    providers: [VisitService, VisitResolver],
    exports: [VisitService],
})
export class VisitModule { }
