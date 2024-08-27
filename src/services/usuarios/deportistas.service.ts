

import { deportistasApi } from "../../apis";
import { Deportista, DeportistaResp, FormDeportista } from "../../interfaces";
import { useDeportistaStore } from "../../store";







export class DeportistasService {



    static todosLosDeportistas = async({ page=0, termino='' }):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('page',  page.toString());
            params.append('termino',  termino);

            const { data } = await deportistasApi.get<any>('/all', { params });
            useDeportistaStore.getState().startTotalDeportistas(data.total);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    

    static listadoMisDeportistas = async({ page=0, termino='' }):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('page',  page.toString());
            params.append('termino',  termino);

            const { data } = await deportistasApi.get<any>('/xadmin', { params });
            useDeportistaStore.getState().startTotalDeportistas(data.total);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static listadoDeportistasXProfesor = async({ page=0, termino='' }):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('page',  page.toString());
            params.append('termino',  termino);

            const { data } = await deportistasApi.get<any>('/xprofesor', { params });
            useDeportistaStore.getState().startTotalDeportistas(data.total);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static deportistaPorID = async(id:string):Promise<Deportista> => {
        try {
            const { data } = await deportistasApi.get<DeportistaResp>(`/xid/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static createDeportista = async({ img, club, profesor, ...deportista}: FormDeportista):Promise<Deportista> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            formData.append('club', JSON.stringify(club));
            formData.append('profesor', JSON.stringify(profesor));

            Object.entries(deportista).forEach(([key, value]: any) => {
                formData.append(key, value.toString());
            });
            const { data } = await deportistasApi.post<DeportistaResp>('/', formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }


    static createDeportistaPorExcel = async(archivo:any):Promise<Deportista[]> => {
        try {
            const formData = new FormData();
            formData.append('excel', archivo);  
            const { data } = await deportistasApi.post<any>('/excel', formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static updateDeportista = async({img, club, profesor, ...deportista}: FormDeportista):Promise<Deportista> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            formData.append('club', JSON.stringify(club));
            formData.append('profesor', JSON.stringify(profesor));

            Object.entries(deportista).forEach(([key, value]:any) => {
                formData.append(key, value.toString());
            });
            const { data } = await deportistasApi.put<DeportistaResp>(`/${deportista.id}`, formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static asignarProfesoresSimultaneo = async(datos:any):Promise<any> => {
        try {
            const { data } = await deportistasApi.post<any>('/profesor/simultaneo', datos);
            return data.msg;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }





}