import { categoriaPatinApi } from "../../apis";
import { mensajesError } from '../../config/mensajesError';









export class CategoriaPatinService {




    static listadoCategoriaPatin = async():Promise<any> => {
        try {
            const { data } = await categoriaPatinApi.get<any>(`/`);
            return data.data;
        } catch (error: any) {
            const errores = mensajesError(error);
            throw new Error(errores);
        }
    }


    
}