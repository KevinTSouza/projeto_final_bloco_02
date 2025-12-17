import { Module } from "@nestjs/common";
import { Categoria } from "./entities/categoria.entity";
import { CategoriaService } from "./services/categoria.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { CategoriaContoller } from "./controllers/categoria.controller";


@Module({
    imports: [TypeOrmModule.forFeature([Categoria])],
    providers: [CategoriaService],
    controllers: [CategoriaContoller],
    exports: [],
})
export class CategoriaModule {}