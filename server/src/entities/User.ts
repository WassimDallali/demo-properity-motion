import 'reflect-metadata';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany } from 'typeorm';
import Property from './Property.js';
import RefreshToken from './RefreshToken.js';

@Entity('users')
export default class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'business_name', type: 'varchar', length: 255 })
  business_name!: string;

  @Column({ name: 'office_address', type: 'varchar', length: 255 })
  office_address!: string;

  @Column({ name: 'post_code', type: 'varchar', length: 50 })
  post_code!: string;

  @Column({ type: 'varchar', length: 255, unique: true })
  email!: string;

  @Column({ type: 'varchar', length: 255 })
  password!: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updated_at!: Date;

  @OneToMany(() => Property, (property) => property.user)
  properties!: Property[];

  @OneToMany(() => RefreshToken, (refreshToken) => refreshToken.user)
  refreshTokens!: RefreshToken[];
}

