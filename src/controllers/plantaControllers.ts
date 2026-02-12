import { Request, Response } from 'express';
import plantaService from '../service/plantaService';

class PlantaController {
    constructor() {

    }

  async ingresar (req: Request, res: Response){
    const {nombre, tipo, ubicacion } = req.body
    console.log('name',nombre)
    try{
    const registro = await plantaService.ingresar(req.body);
    res.status(201).json(registro);
    }catch (err) {
    if (err instanceof Error) {
      res.status(500).send(err.message);
    }
  }
  };

  async consultar(req: Request, res: Response) {
    try {
    const data = await plantaService.consultar();
    res.status(200).json(data);

    }catch (err){
      if (err instanceof Error) {
        res.status(500).send(err.message);
    }
  }
}

  async consultarDetalle(req: Request, res: Response) {
    const { id } = req.params;
    try {
      const planta = await plantaService.consultarDetalle(Number(id));
      if (!planta) {
        return res.status(404).json({ error: 'Planta no encontrada' });
      }
      res.status(200).json(planta);

    } catch (err) {
      if (err instanceof Error) {
        res.status(500).send(err.message);
      }
    }
  }

  async actualizar(req: Request, res: Response) {
    const { id } = req.params;
      try {
      const regristroActualizado = await plantaService.actualizar(Number(id),req.body);
      res.status(200).json(regristroActualizado);
    } catch (err) {
        if (err instanceof Error) {
          res.status(500).send(err.message);
        }
      }
    }

    async borrar(req: Request, res: Response) {
        const { id } = req.params;
        try {
            await plantaService.borrar(Number(id));
            res.status(204);
        } catch (err) {
            if (err instanceof Error)
                res.status(500).send(err.message);
        }
    }
}

export default new PlantaController();
