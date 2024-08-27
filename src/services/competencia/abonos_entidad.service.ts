

import { abonosEntidadApi } from '../../apis';







export class AbonosEntidadService {


    static createAbonoEntidad = async({ img, ...abono}: any):Promise<any> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(abono).forEach(([key, value]:any) => {
                formData.append(key, value.toString());
            });
            const { data } = await abonosEntidadApi.post<any>('/', formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static listAbonosXEntidad = async(id:string, categoria:string):Promise<any> => {
        try {
            const { data } = await abonosEntidadApi.get<any>(`/entidad/${id}/${categoria}`);
            return { data: data.data, totales: data.totales };
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static listPagoTotales = async(id:string):Promise<any> => {
        try {
            const { data } = await abonosEntidadApi.get<any>(`/totales/${id}`);
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static eliminarAbono = async(id:string):Promise<any> => {
        try {
            const { data } = await abonosEntidadApi.delete<any>(`/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }


    // static listadoMisCompetencias = async():Promise<Competencia[]> => {
    //     try {
    //         const { data } = await competenciaApi.get<CompetenciasResp>('/admin/all');
    //         return data.data;
    //     } catch (error: any) {
    //         const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
    //         throw new Error(errores);
    //     }
    // }



    // static competenciaPorID = async(id:string):Promise<Competencia> => {
    //     try {
    //         const { data } = await competenciaApi.get<CompetenciaResp>(`/${id}`);
    //         return data.data;
    //     } catch (error: any) {
    //         const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
    //         throw new Error(errores);
    //     }
    // }



    


    
}