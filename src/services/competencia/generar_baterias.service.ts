
import { generarBateriasApi } from '../../apis';
import Swal from 'sweetalert2';







export class GenerarBateriasService {


    static generarBaterias = async(bateria: any):Promise<any> => {
        try {
            const { data } = await generarBateriasApi.post<any>('/', bateria);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            Swal.fire('Error', errores, 'error')
            throw new Error(errores);
        }
    }




    static generarBateriasArbitro = async(bateria: any):Promise<any> => {
        try {
            const { data } = await generarBateriasApi.post<any>('/arbitro', bateria);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            Swal.fire('Error', errores, 'error')
            // throw new Error(errores);
            return false;
        }
    }



    


    
}