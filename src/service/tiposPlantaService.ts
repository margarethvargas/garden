import TiposPlanta from "../models/tiposPlanta"


class tipoPlantaService {

    async ingresar (data: any) {
        return await TiposPlanta.save(data);
    }

    async consultar(){
        return await TiposPlanta.find();
    }

    async consultarDetalle(id: number){
        return await TiposPlanta.findOneBy({id});
    }

    async actualizar(id:number, data:any) {
        const planta = await TiposPlanta.findOneBy({id});
        if(!planta){
            throw new Error ("Planta no encontrada");
        }
        await TiposPlanta.update({id},data);
        return await TiposPlanta.findOneBy({id});
    }

    async borrar(id:number){
        const planta = await TiposPlanta.findOneBy({id});
        if(!planta){
            throw new Error ("Planta no encontrada");
        }
        await TiposPlanta.delete({id});
    }
}

export default new tipoPlantaService() ;