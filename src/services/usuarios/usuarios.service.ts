

import { usuariosApi } from "../../apis";
import { Usuario, UsuarioResp, UsuariosResp } from "../../interfaces";
import { useUsuariosStore } from "../../store";

import Swal from "sweetalert2";





export class UsuariosService {


    static listadoUsuarios = async({ page=0, termino='' }):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('page',  page.toString());
            params.append('termino',  termino);
            const { data } = await usuariosApi.get<UsuariosResp>('/', { params });
            useUsuariosStore.getState().startTotalUsuarios(data.total!);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static listadoUserTipo = async(tipo:string):Promise<any> => {
        try {
            const { data } = await usuariosApi.get<any>(`/tipo/${tipo}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }






    static createUsuario = async({ img, ...user}: Usuario):Promise<Usuario> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(user).forEach(([key, value]) => {
                formData.append(key, value.toString());
            });
            const { data } = await usuariosApi.post<UsuarioResp>('/', formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static createDesdeRegister = async(user:any):Promise<boolean> => {
        try {
            const { data } = await usuariosApi.post<any>('/register', user);
            Swal.fire('Usuario Creado', `Su usuario es: ${data.data.correo} y su contraseña temporal es: 1234567Sa`, 'success');
            return true;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            Swal.fire('Error', errores, 'error')
            return false;
        }
    }



    static updateUsuario = async({ img, ...user}: Usuario):Promise<Usuario> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            Object.entries(user).forEach(([key, value]) => {
                formData.append(key, value.toString());
            });
            const { data } = await usuariosApi.put<UsuarioResp>(`/${user.id}`, formData);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static usuarioPorID = async(id:string):Promise<Usuario> => {
        try {
            const { data } = await usuariosApi.get<UsuarioResp>(`/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }

    

    static updateCorreoUsuario = async(correo: string):Promise<any> => {
        try {
            const { data } = await usuariosApi.put<any>(`/correo/update`, {correo});
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            Swal.fire('Error', errores, 'error')
        }
    }


}