import express, { Request, Response } from 'express';
import cors from 'cors';
import morgan from 'morgan';
import plantaRoutes from './routes/plantaRoutes';
import tipoPlantaRoutes from './routes/tiposPlantaRoutes';
import ubicacionPlanta from './routes/ubicacionPlantaRoute'

const app = express();
app.use (express.json());
app.use(cors());
app.use(morgan('dev'));

app.get('/', (req: Request, res: Response) => {
    console.log('Hola mundo');
    res.send("Hola mundo");
});

app.use('/plantas', plantaRoutes);
app.use('/tipoPlanta', tipoPlantaRoutes)
app.use('/ubicacionPlanta', ubicacionPlanta)

export default app;