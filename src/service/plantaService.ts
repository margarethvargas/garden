import Plantas from "../models/plantas"

class plantaService {

    async ingresar (data: any) {
        return await Plantas.save(data);
    }

    async consultar(){
        return await Plantas.find();
    }

    async consultarDetalle(id: number){
        return await Plantas.findOneBy({id});
    }

    async actualizar(id:number, data:any) {
        const planta = await Plantas.findOneBy({id});
        if(!planta){
            throw new Error ("Planta no encontrada");
        }
        await Plantas.update({id},data);
        return await Plantas.findOneBy({id});
    }

    async borrar(id:number){
        const planta = await Plantas.findOneBy({id});
        if(!planta){
            throw new Error ("Planta no encontrada");
        }
        await Plantas.delete({id});
    }
}

export default new plantaService() ;