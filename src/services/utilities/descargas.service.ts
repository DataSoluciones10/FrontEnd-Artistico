
import { descargasApi } from '../../apis';
import { mensajesError } from '../../config/mensajesError';







export class DescargasService {
    


    static descargarReportePruebas = async(pruebas:any):Promise<any> => {
        try {
            const { data } = await descargasApi.post<any>(`/reporte/pruebas`, pruebas, {responseType: 'arraybuffer'});
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static descargarReporteEntidades = async(pruebas:any):Promise<any> => {
        try {
            const { data } = await descargasApi.post<any>(`/reporte/entidades`, pruebas, {responseType: 'arraybuffer'});
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static descargarReporteClasificatoria = async(pruebas:any):Promise<any> => {
        try {
            const { data } = await descargasApi.post<any>(`/reporte/clasificatoria`, pruebas, {responseType: 'arraybuffer'});
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }




    static descargarCertificadoDeportivo = async(datos:any):Promise<any> => {
        try {
            const { data } = await descargasApi.post<any>(`/certificado/deportivo`, datos, {responseType: 'arraybuffer'});
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    
    static descargarFacturaCompetencia = async(pago:any):Promise<any> => {
        try {
            const { data } = await descargasApi.post<any>(`/factura/competencia`, pago, {responseType: 'arraybuffer'});
            return data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }





    static descargarDataExcel = async(datos:any):Promise<any> => {
        try {
            const { data } = await descargasApi.post<any>(`/transformar/excel`, datos);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    } 


}