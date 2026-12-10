import { authApi } from "../../apis";
import { Usuario } from "../../interfaces";

import Swal from "sweetalert2";
import { mensajesError } from '../../config/mensajesError';





export interface LoginResponse {
    usuario: Usuario;
    menu:    any[];
    token:   string;
}



export class AuthService {



    static actualizarPassword = async (valor:any): Promise<any> => {
        try {
            const { data } = await authApi.put<any>('/update/password', valor);
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static login = async (correo:string, password:string): Promise<LoginResponse> => {
        try {
            const { data } = await authApi.post<LoginResponse>('/login', {correo, password});
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }


    

    static checkStatus = async (): Promise<LoginResponse> => {
        try {
            const { data } = await authApi.get<LoginResponse>('/renew');
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    static resetPassword = async (id:string): Promise<any> => {
        try {
            const { data } = await authApi.put<any>(`/reset/password/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            Swal.fire('Error', errores, 'error');
            throw new Error(errores);
        }
    }




    static terminosCondiciones = async (): Promise<any> => {
        try {
            const { data } = await authApi.post<any>('/terminos');
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    static editarPerfil = async(usuario: Partial<Usuario>): Promise<Usuario> => {
        try {
            const { data } = await authApi.put<any>('/perfil', usuario);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    static actualizarFoto = async(img: File): Promise<Usuario> => {
        try {
            const formData = new FormData();
            formData.append('images', img);
            const { data } = await authApi.put<any>('/foto', formData);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }


}
