

import { ciudadesApi } from '../../apis';
import { Ciudad, CiudadesResp, Region, RegionesResp } from '../../interfaces';
import { mensajesError } from '../../config/mensajesError';







export class CiudadesService {




    static listadoCiudades = async(region: string):Promise<Ciudad[]> => {
        try {
            const { data } = await ciudadesApi.get<CiudadesResp>(`/region?region=${region}`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }


    static listadoRegiones = async():Promise<Region[]> => {
        try {
            const { data } = await ciudadesApi.get<RegionesResp>(`/regiones`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }



    
}