"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const plantaModels_1 = __importDefault(require("../models/plantaModels"));
class PlantaController {
    constructor() {
    }
    async consultar(req, res) {
        try {
            const data = await plantaModels_1.default.find();
            res.status(200).json(data);
        }
        catch (err) {
            if (err instanceof Error) {
                res.status(500).send(err.message);
            }
        }
    }
    async consultarDetalle(req, res) {
        const { id } = req.params;
        try {
            const planta = await plantaModels_1.default.findOneBy({ id: Number(id) });
            if (!planta) {
                return res.status(404).json({ error: 'Planta no encontrada' });
            }
            res.status(200).json(planta);
        }
        catch (err) {
            if (err instanceof Error) {
                res.status(500).send(err.message);
            }
        }
    }
    async ingresar(req, res) {
        try {
            const registro = await plantaModels_1.default.save(req.body);
            res.status(201).json(registro);
        }
        catch (err) {
            if (err instanceof Error) {
                res.status(500).send(err.message);
            }
        }
    }
    ;
    async actualizar(req, res) {
        const { id } = req.params;
        try {
            const planta = await plantaModels_1.default.findOneBy({ id: Number(id) });
            if (!planta) {
                throw new Error('Planta no encontrada');
            }
            await plantaModels_1.default.update({ id: Number(id) }, req.body);
            const regristroActualizado = await plantaModels_1.default.findOneBy({ id: Number(id) });
            res.status(200).json(regristroActualizado);
        }
        catch (err) {
            if (err instanceof Error) {
                res.status(500).send(err.message);
            }
        }
    }
    async borrar(req, res) {
        const { id } = req.params;
        try {
            const registro = await plantaModels_1.default.findOneBy({ id: Number(id) });
            if (!registro) {
                throw new Error('Estudiante no encontrado');
            }
            await plantaModels_1.default.delete({ id: Number(id) });
            res.status(204);
        }
        catch (err) {
            if (err instanceof Error)
                res.status(500).send(err.message);
        }
    }
}
exports.default = new PlantaController();
