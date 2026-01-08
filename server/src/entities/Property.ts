import 'reflect-metadata';
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import User from './User.js';

export enum PropertyStatus {
  SALE = 'Sale',
  LET = 'Let',
}

@Entity('properties')
export default class Property {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ name: 'user_id', type: 'int' })
  user_id!: number;

  @ManyToOne(() => User, (user) => user.properties, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @Column({ name: 'property_name', type: 'varchar', length: 255 })
  property_name!: string;

  @Column({ type: 'varchar', length: 255 })
  address!: string;

  @Column({ type: 'varchar', length: 100 })
  city!: string;

  @Column({ type: 'varchar', length: 100 })
  country!: string;

  @Column({ name: 'post_code', type: 'varchar', length: 50 })
  post_code!: string;

  @Column({ name: 'property_reference', type: 'varchar', length: 100, nullable: true })
  property_reference?: string;

  @Column({ name: 'property_value', type: 'decimal', precision: 15, scale: 2, nullable: true })
  property_value?: number;

  @Column({ name: 'property_type', type: 'varchar', length: 50, nullable: true })
  property_type?: string;

  @Column({ name: 'access_property', type: 'varchar', length: 100, nullable: true })
  access_property?: string;

  @Column({
    name: 'property_status',
    type: 'enum',
    enum: PropertyStatus,
    default: PropertyStatus.SALE,
  })
  property_status!: PropertyStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2, nullable: true })
  dimension?: number;

  @Column({ type: 'int', nullable: true })
  bedrooms?: number;

  @Column({ type: 'int', nullable: true })
  bathrooms?: number;

  @Column({ type: 'int', nullable: true })
  floors?: number;

  @Column({ type: 'boolean', default: false })
  parking!: boolean;

  @Column({ type: 'boolean', default: false })
  garden!: boolean;

  @Column({ type: 'boolean', default: false })
  garage!: boolean;

  @Column({ name: 'marketing_percentage', type: 'int', default: 0 })
  marketing_percentage!: number;

  @Column({ name: 'compliance_percentage', type: 'int', default: 0 })
  compliance_percentage!: number;

  @Column({ name: 'image_url', type: 'varchar', length: 500, nullable: true })
  image_url?: string;

  @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
  created_at!: Date;

  @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
  updated_at!: Date;
}

