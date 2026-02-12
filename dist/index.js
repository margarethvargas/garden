"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const app_1 = __importDefault(require("./app"));
const conexion_1 = require("./db/conexion");
async function main() {
    try {
        await conexion_1.AppDataSource.initialize();
        console.log('Database connection established successfully');
        app_1.default.listen(6505, () => {
            console.log('Server is running on port 6505');
        });
    }
    catch (err) {
        if (err instanceof Error) {
            console.error(err.message);
        }
    }
}
main();
