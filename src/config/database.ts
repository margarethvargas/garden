import 'reflect-metadata';
import { DataSource } from 'typeorm';
import dotenv from 'dotenv';
import Plantas from '../models/plantas';
import TiposPlanta from '../models/tiposPlanta';
import UbicacionPlanta from '../models/ubicacionPlanta';

dotenv.config();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,           
  port: Number(process.env.DB_PORT),   
  username: process.env.DB_USER,       
  password: process.env.DB_PASSWORD, 
  database: process.env.DB_NAME,  
  logging: true,
  entities: [Plantas, TiposPlanta, UbicacionPlanta],
  migrations: ['src/migrations/*.ts'],
  subscribers: [],
  synchronize: true,
});
