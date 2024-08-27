

import { clasificatoriaApi } from '../../apis';






export class ClasificatoriaService {



    static listadoClasificatoriaXRonda = async(id:string):Promise<any[]> => {
        try {
            const { data } = await clasificatoriaApi.get<any>(`/ronda/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static listadoClasificatoriaXFiltro = async(valor:any):Promise<any[]> => {
        try {
            const { data } = await clasificatoriaApi.post<any>(`/filtros/${valor.id}`, valor);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static clasificatoriaPorArbitro = async():Promise<any> => {
        try {
            const { data } = await clasificatoriaApi.get(`/xarbitro`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }

    


    static generarClasificatoria = async(datos:any):Promise<any> => {
        try {
            const { data } = await clasificatoriaApi.post<any>('/', datos);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }

    



}