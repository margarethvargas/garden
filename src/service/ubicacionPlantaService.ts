import UbicacionPlanta from "../models/ubicacionPlanta";

class ubicacionPlanta {

    async ingresar (data: any) {
        return await UbicacionPlanta.save(data);
    }

    async consultar(){
        return await UbicacionPlanta.find();
    }

    async consultarDetalle(id: number){
        return await UbicacionPlanta.findOneBy({id});
    }

    async actualizar(id:number, data:any) {
        const planta = await UbicacionPlanta.findOneBy({id});
        if(!planta){
            throw new Error ("Planta no encontrada");
        }
        await UbicacionPlanta.update({id},data);
        return await UbicacionPlanta.findOneBy({id});
    }

    async borrar(id:number){
        const planta = await UbicacionPlanta.findOneBy({id});
        if(!planta){
            throw new Error ("Planta no encontrada");
        }
        await UbicacionPlanta.delete({id});
    }
}

export default new ubicacionPlanta() ;