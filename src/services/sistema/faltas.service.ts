
import { faltasApi } from '../../apis';
import { mensajesError } from '../../config/mensajesError';







export class FaltasService {



    static faltaPorID = async(id:string):Promise<any> => {
        try {
            const { data } = await faltasApi.get<any>(`/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static listadoFaltas = async():Promise<any[]> => {
        try {
            const { data } = await faltasApi.get<any>('/');
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static createFalta = async(falta:any):Promise<any> => {
        try {
            const { data } = await faltasApi.post<any>('/', falta);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }





    static updateFalta = async(falta: any):Promise<any> => {
        try {
            const { data } = await faltasApi.put<any>(`/${falta.id}`, falta);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



}