

import { pruebasApi } from '../../apis';







export class PruebasService {




    static pruebaPorID = async(id:string):Promise<any> => {
        try {
            const { data } = await pruebasApi.get<any>(`/xid/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static listadoPruebasXFiltro = async({id, rama, categoria, prueba, tipoReporte }:any):Promise<any[]> => {
        try {
            const { data } = await pruebasApi.get<any>(`/filtros/${id}?rama=${rama}&categoria=${categoria}&prueba=${prueba}&tipoReporte=${tipoReporte}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static pruebaPorArbitro = async():Promise<any> => {
        try {
            const { data } = await pruebasApi.get(`/xarbitro`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }
    



    static pruebasXCategoriaAndEntidad = async(datos:any):Promise<any> => {
        try {
            const { data } = await pruebasApi.post(`/categoria/entidad`, datos);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }





    static createPrueba = async(pruebas:any):Promise<any> => {
        try {
            const { data } = await pruebasApi.post<any>('/', pruebas);
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static updatePrueba = async(prueba:any):Promise<any> => {
        try {
            const { data } = await pruebasApi.put<any>(`/${prueba.id}`, prueba);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    

    static eliminarPrueba = async(id:string):Promise<any> => {
        try {
            const { data } = await pruebasApi.delete<any>(`/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    

    static generalCompetenciaXFiltros = async({ id, rama, categoria, tipoReporte, tipoPatin }:any):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('id', id);
            params.append('rama', rama);
            params.append('categoria', categoria);
            params.append('tipoReporte',  tipoReporte);
            params.append('tipoPatin',  tipoPatin);
            const { data } = await pruebasApi.get<any>(`/general`, { params });
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    
   



    
}