import express from 'express';
import plantaController from '../controllers/plantaControllers';
const { Router } = express;
const router = Router();

router.route('/')
    .get(plantaController.consultar)
    .post(plantaController.ingresar);

router.route('/:id')
    .get(plantaController.consultarDetalle)
    .put(plantaController.actualizar)
    .delete(plantaController.borrar);

export default router;
