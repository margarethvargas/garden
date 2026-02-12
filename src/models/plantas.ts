import {BaseEntity, Column, Entity, PrimaryGeneratedColumn, ManyToOne, CreateDateColumn,UpdateDateColumn} from 'typeorm';
import TiposPlanta from './tiposPlanta';
import Ubicaciones from './ubicacionPlanta';

@Entity()
class Plantas extends BaseEntity {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  nombre: string;

  @Column()
  descripcion: string;

  @Column()
  estado: string;

  @Column()
  activo: boolean;

  // Relación MUCHOS → UNO
  @ManyToOne(() => TiposPlanta, tipo => tipo.plantas)
  tipo: TiposPlanta;

  @ManyToOne(() => Ubicaciones, ubicacion => ubicacion.plantas)
  ubicacion: Ubicaciones;

  // Fechas automáticas
  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}

export default Plantas;
