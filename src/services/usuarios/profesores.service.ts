

import { usuariosApi } from "../../apis";
import { Usuario, UsuarioResp, UsuariosResp } from "../../interfaces";
import { mensajesError } from '../../config/mensajesError';







export class ProfesoresService {


    static listadoMisProfesores = async():Promise<UsuariosResp> => {
        try {
            const { data } = await usuariosApi.get<UsuariosResp>('/admin/profesor');
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    static listadoMisProfesoresAndYo = async():Promise<UsuariosResp> => {
        try {
            const { data } = await usuariosApi.get<UsuariosResp>('/profesor/andadmin');
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static createProfesor = async({ img, club, ...profesor}: Usuario):Promise<Usuario> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            formData.append('club', JSON.stringify(club));

            Object.entries(profesor).forEach(([key, value]) => {
                formData.append(key, value.toString());
            });
            const { data } = await usuariosApi.post<UsuarioResp>('/profesor', formData);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }


    static updateProfesor = async({ img, club, ...user}: Usuario):Promise<Usuario> => {
        try {
            const formData = new FormData();
            formData.append('images', img);  

            formData.append('club', JSON.stringify(club));

            Object.entries(user).forEach(([key, value]) => {
                formData.append(key, value.toString());
            });
            const { data } = await usuariosApi.put<UsuarioResp>(`/profesor/${user.id}`, formData);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



}