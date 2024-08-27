import { categoriaPatinApi } from "../../apis";









export class CategoriaPatinService {




    static listadoCategoriaPatin = async():Promise<any> => {
        try {
            const { data } = await categoriaPatinApi.get<any>(`/`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }


    
}