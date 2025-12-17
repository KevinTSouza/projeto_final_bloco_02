import { IsNotEmpty } from "class-validator";
import { Column, Entity, PrimaryColumn, PrimaryGeneratedColumn } from "typeorm";


@Entity({name: 'tb_categoria'})
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({
        length: 255,
        nullable: false
    })
    tipo: string;

    @Column({
        length: 255
    })
    descricao: string;

}