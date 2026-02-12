import { Request, Response } from 'express';
import ubicacionPlantaService from '../service/ubicacionPlantaService';

class TiposPlantaController {
    constructor() {

    }

  async ingresar (req: Request, res: Response){
    const {nombre, descripcion, plantas } = req.body
    try{
    const registro = await ubicacionPlantaService.ingresar(req.body);
    res.status(201).json(registro);
    }catch (err) {
    if (err instanceof Error) {
      res.status(500).send(err.message);
    }
  }
  };

  async consultar(req: Request, res: Response) {
    try {
    const data = await ubicacionPlantaService.consultar();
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
      const planta = await ubicacionPlantaService.consultarDetalle(Number(id));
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
      const regristroActualizado = await ubicacionPlantaService.actualizar(Number(id),req.body);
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
            await ubicacionPlantaService.borrar(Number(id));
            res.status(204);
        } catch (err) {
            if (err instanceof Error)
                res.status(500).send(err.message);
        }
    }
}

export default new TiposPlantaController();