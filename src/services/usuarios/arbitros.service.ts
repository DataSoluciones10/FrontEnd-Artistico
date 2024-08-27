

import { usuariosApi } from "../../apis";







export class ArbitrosService {



    static listadoMisArbitros = async():Promise<any> => {
        try {
            const { data } = await usuariosApi.get<any>('/arbitros/admin');
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static createArbitro = async({ img, ...arbitro}: any):Promise<any> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(arbitro).forEach(([key, value]:any) => {
                formData.append(key, value.toString());
            });
            const { data } = await usuariosApi.post<any>('/arbitro', formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }

    


    static updateArbitro = async({ img, ...user}: any):Promise<any> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(user).forEach(([key, value]:any) => {
                formData.append(key, value.toString());
            });

            const { data } = await usuariosApi.put<any>(`/arbitro/${user.id}`, formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static updateArrayArbitros = async( arbitros: any):Promise<any> => {
        try {
            const { data } = await usuariosApi.post<any>(`/arbitros/array`, arbitros);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }


}