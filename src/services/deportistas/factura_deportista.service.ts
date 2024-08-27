
import { facturaDeportistaApi } from '../../apis';
import { useFacturaDeportistaStore } from '../../store';







export class FacturaDeportistaService {




    static listFacturasXClubes = async({ estado, termino, page }:any):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('estado',  estado);
            params.append('termino',  termino);
            params.append('page',  page);
            const { data } = await facturaDeportistaApi.get<any>(`/xclub`, { params });
            useFacturaDeportistaStore.getState().startTotalFacturas(data.total);

            return data.data
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }



    // static listFacturasSinAbono = async({ page, termino }:any):Promise<any> => {
    //     try {
    //         const params = new URLSearchParams();
    //         params.append('page',  page.toString());
    //         params.append('termino',  termino);

    //         const { data } = await facturaDeportistaApi.get<any>(`/sinabono`, { params });
    //         useFacturaDeportistaStore.getState().startTotalFacturas(data.total);
    //         return data.data
    //     } catch (error: any) {
    //         const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
    //         throw new Error(errores);
    //     }
    // }




    static filtroFacturaXMeses = async({ inicio, final, pago, page }:any):Promise<any> => {
        try {
            const params = new URLSearchParams();
            params.append('inicio',  inicio);
            params.append('final',  final);
            params.append('pago',  pago);
            params.append('page',  page.toString());


            const [data, totales] = await Promise.all([
                facturaDeportistaApi.get<any>(`/filtros`, { params }),
                facturaDeportistaApi.get<any>(`/filtros/total`, { params }),
            ]);


            useFacturaDeportistaStore.getState().startTotalFacturas(data.data.total);
            useFacturaDeportistaStore.getState().startListarTablaTotales(totales.data.data);

            return data.data.data

        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }





    
    static listFacturasXDeportista = async(id:string):Promise<any> => {
        try {
            const { data } = await facturaDeportistaApi.get<any>(`/xdeportista/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static facturasDeportistaPorID = async(id:string):Promise<any> => {
        try {
            const { data } = await facturaDeportistaApi.get(`/xid/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }







    
}