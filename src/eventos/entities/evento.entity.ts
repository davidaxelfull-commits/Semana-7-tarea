import {
  Column,
  CreateDateColumn,
  Entity,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity('eventos')
export class Evento {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ length: 150, unique: true })
  titulo!: string;

  @Column({ length: 255 })
  descripcion!: string;

  @Column({ type: 'date' })
  fecha!: Date;

  @Column({ length: 150 })
  lugar!: string;

  @Column()
  capacidad!: number;

  @Column({ length: 50 })
  estado!: string;

  @CreateDateColumn()
  createAt!: Date;

  @UpdateDateColumn()
  updateAt!: Date;
}
