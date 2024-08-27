
import Swal from 'sweetalert2';
import { asistenciasApi } from '../../apis';
import { useAsistenciasStore } from '../../store';







export class AsistenciasService {



    
    static listAsistenciaXMes = async(id:string):Promise<any> => {
        try {
            const { data } = await asistenciasApi.get<any>(`/asistencias/${id}`);
            return data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }





    static createAsistencias = async(body: any):Promise<any> => {
        try {
            const { data } = await asistenciasApi.post<any>('/', body);
            Swal.fire('Exitoso', data.msg, 'success');
            return true;
            // useFacturaDeportistaStore.getState().startUpdateFacturasDeportista(data.data);
            // return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }


    
    static listAsistenciaXProfesor = async({ rol, page, termino }:any):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('rol',  rol);
            params.append('page',  page);
            params.append('termino',  termino);

            const { data } = await asistenciasApi.get<any>(`/list/xdia/`, { params });
            useAsistenciasStore.getState().startTotalAsistencias(data.total);

            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    static listNoAsistenciaXProfesor = async({ rol, page, termino }:any):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('rol',  rol);
            params.append('page',  page);
            params.append('termino',  termino);

            const { data } = await asistenciasApi.get<any>(`/nolist/xdia/`, { params });
            useAsistenciasStore.getState().startTotalAsistencias(data.total);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static filtroAsistenciasXMeses = async({ inicio, final, rol, page }:any):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('inicio',  inicio);
            params.append('final',  final);
            params.append('rol',  rol);
            params.append('page',  page.toString());

            const { data } = await asistenciasApi.get<any>(`/filtros/xmes/`, { params });
            useAsistenciasStore.getState().startTotalAsistenciasMes(data.total);
            return data.data;

        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }





    
}