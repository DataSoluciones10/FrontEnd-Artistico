

import { temporadaApi } from '../../apis';
import { mensajesError } from '../../config/mensajesError';







export class TemporadaService {



    static temporadaPorID = async(id:string):Promise<any> => {
        try {
            const { data } = await temporadaApi.get(`/xid/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static confirmarTemporada = async(temporada:any):Promise<any> => {
        try {
            const { data } = await temporadaApi.post<any>('/confirmar', temporada);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static createTemporada = async(temporada:any):Promise<any> => {
        try {
            const { data } = await temporadaApi.post<any>('/', temporada);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static updateTemporada = async(temporada: any):Promise<any> => {
        try {
            const { data } = await temporadaApi.put<any>(`/${temporada.id}`, temporada);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    static listTemporadasXCompetencia = async(id:string):Promise<any[]> => {
        try {
            const { data } = await temporadaApi.get<any>(`/competencia/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    static updateTemporadaSetting = async(temporada: any):Promise<any> => {
        try {
            const { data } = await temporadaApi.post<any>(`/setting`, temporada);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }


    
}