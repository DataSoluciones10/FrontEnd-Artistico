

import { historialNumeroApi } from '../../apis';
import { mensajesError } from '../../config/mensajesError';







export class HistorialNumeroService {
    


    static historialNumeroPorID = async(id:string):Promise<any> => {
        try {
            const { data } = await historialNumeroApi.get<any>(`/xid/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static generarNumeracion = async(numeracion:any):Promise<any> => {
        try {
            const { data } = await historialNumeroApi.post<any>('/', numeracion);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static actualizarNumeroDeportista = async(numero:any):Promise<any> => {
        try {
            const { data } = await historialNumeroApi.put<any>('/cambiarnumero', numero);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }


    
}