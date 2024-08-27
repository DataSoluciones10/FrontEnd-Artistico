
import { abonoFacturaApi } from '../../apis';
import { useFacturaDeportistaStore } from '../../store';




// export const sleep = ( seconds: number ):Promise<boolean> => {
//     return new Promise( resolve => {
//       setTimeout( () => {
//         resolve( true );
//       }, seconds * 1000 );
//     });
//   }





export class AbonoFacturaService {



    static createAbonoFactura = async(body: any):Promise<any> => {
        try {
            const { data } = await abonoFacturaApi.post<any>('/', body);
            useFacturaDeportistaStore.getState().startUpdateFacturasDeportista(data.data);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static listAbonosXFactura = async(id:string):Promise<any> => {
        try {
            const { data } = await abonoFacturaApi.get<any>(`/xfactura/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    static eliminarAbonoFactura = async(id:string):Promise<any> => {
        try {
            const { data } = await abonoFacturaApi.delete<any>(`/${id}`);
            return data.data;
        } catch (error: any) {
            const errores = error.response.data['msg'] || error.response.data.errors[0]['msg'];
            throw new Error(errores);
        }
    }




    
}