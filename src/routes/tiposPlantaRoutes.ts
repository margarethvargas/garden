import express from 'express';
import tiposPlantaController from '../controllers/tiposPlantaControllers';
const { Router } = express;
const router = Router();

router.route('/')
    .get(tiposPlantaController.consultar)
    .post(tiposPlantaController.ingresar);

router.route('/:id')
    .get(tiposPlantaController.consultarDetalle)
    .put(tiposPlantaController.actualizar)
    .delete(tiposPlantaController.borrar);

export default router;