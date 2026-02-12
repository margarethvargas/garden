import express from 'express';
import ubicacionPlantaController from '../controllers/ubicacionPlantaControllers';
const { Router } = express;
const router = Router();

router.route('/')
    .get(ubicacionPlantaController.consultar)
    .post(ubicacionPlantaController.ingresar);

router.route('/:id')
    .get(ubicacionPlantaController.consultarDetalle)
    .put(ubicacionPlantaController.actualizar)
    .delete(ubicacionPlantaController.borrar);

export default router;