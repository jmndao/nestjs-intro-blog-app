import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: false,
  })
  firstName: string;

  @Column({
    type: 'varchar',
    length: 80,
    nullable: true,
  })
  lastName: string;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 255,
    unique: true,
  })
  email: string;

  @Column({
    type: 'varchar',
    nullable: false,
    length: 128,
  })
  password: string;
}
