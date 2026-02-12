"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const plantaControllers_1 = __importDefault(require("../controllers/plantaControllers"));
const { Router } = express_1.default;
const router = Router();
router.get('/', plantaControllers_1.default.consultar);
router.post('/', plantaControllers_1.default.ingresar);
router.route('/:id')
    .get(plantaControllers_1.default.consultarDetalle)
    .put(plantaControllers_1.default.actualizar)
    .delete(plantaControllers_1.default.borrar);
exports.default = router;
