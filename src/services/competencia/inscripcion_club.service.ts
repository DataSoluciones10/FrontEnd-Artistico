

import { inscripcionClubApi } from '../../apis';







export class InscripcionClubService {


    
    static incripcionesXClubXId = async(id:string):Promise<any> => {
        try {
            const { data } = await inscripcionClubApi.get<any>(`/xid/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }





    static listadoClubXTemporadaXPatin = async(id:string):Promise<any[]> => {
        try {
            const { data } = await inscripcionClubApi.get<any>(`/temporada/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }


    static misIncripciones = async():Promise<any> => {
        try {
            const { data } = await inscripcionClubApi.get<any>('/me');
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    // static incripcionesXClub = async(id:string):Promise<any> => {
    //     try {
    //         const { data } = await inscripcionClubApi.get<any>(`/club/inscritos/${id}`);
    //         return data.data;
    //     } catch (error: any) {
    //         const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
    //         throw new Error(errores);
    //     }
    // }




}