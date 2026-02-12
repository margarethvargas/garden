import { BaseEntity, Column, Entity, PrimaryGeneratedColumn, OneToMany } from "typeorm";
import Plantas from "./plantas";

@Entity()
class TiposPlanta extends BaseEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column({ nullable: true })
  descripcion: string;

  @OneToMany(() => Plantas, planta => planta.tipo)
  plantas: Plantas[];
}

export default TiposPlanta;
