
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";

import { FacturaDeportistaService } from "../../services";
import Swal from "sweetalert2";








interface FacturaDeportistaState {

    activeFacturaDeportista: any;
    facturaDeportistas: any;
    isLoadingFacturaDeportista: boolean;
    tablaTotales: any;
    totalFacturas: number;


    startTotalFacturas: (total: number) => void,
    startListadoPagosClear: () => void,
    startListarTablaTotales: (valor:any) => void,
    startLimpiarFacturaActiva: () => void,
    startListadoPagosXDeportista: (id:string) => Promise<boolean>,
    startFacturaDeportistaID: (id:string) => Promise<boolean>,
    startUpdateFacturasDeportista: (factura:any) => void,

}




const storeApi: StateCreator<FacturaDeportistaState> = (set) => ({

    activeFacturaDeportista: null,
    facturaDeportistas: [],
    isLoadingFacturaDeportista: false,
    tablaTotales: null,
    totalFacturas: 0,




    startTotalFacturas: (total:number) => {
        set({ totalFacturas: total });
    },

    

    startListadoPagosClear: () => {
        set({ facturaDeportistas: [] });
    },


    
    startListarTablaTotales: (valor) => {
        set({ tablaTotales: valor });
    },



    startLimpiarFacturaActiva: () => {
        set({ activeFacturaDeportista: null });
    },



    startListadoPagosXDeportista: async(id) => {
        try {
            set({ isLoadingFacturaDeportista: true });
            const data = await FacturaDeportistaService.listFacturasXDeportista(id);
            set({ facturaDeportistas: data, isLoadingFacturaDeportista: false });
            return true;
        } catch (error:any) {
            set({ isLoadingFacturaDeportista: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startFacturaDeportistaID: async(id: string) => {
        try {
            const data = await FacturaDeportistaService.facturasDeportistaPorID(id);
            set({ activeFacturaDeportista: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startUpdateFacturasDeportista: async(factura: any) => {
        set( state => ({ 
            facturaDeportistas: state.facturaDeportistas.map( (c:any) => {
                if(c.id === factura.id){ return factura }
                return c
            })
        }));
    },







});






export const useFacturaDeportistaStore = create<FacturaDeportistaState>()(
    devtools(
        storeApi
    )
)
