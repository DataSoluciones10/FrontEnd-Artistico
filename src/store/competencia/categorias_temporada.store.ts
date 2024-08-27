
import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";
import { CategoriaTemporadaService } from "../../services";
import { generarTituloCategoriaTemporada } from "../../helpers";

import Swal from "sweetalert2";






interface CategoriasTemporadaState {

    activeCategoriaTemporada: any | null;
    categoriasTemporada: any[];
    isLoadingCategoriaTemporada: boolean,
    total: number;
    
    
    startCategoriasClearActive: () => void,
    startCategoriasXID: (id:string) => Promise<boolean>,
    startCategoriasXArbitro: (datos:any) => Promise<boolean>,
    startCategoriasXTemporada: (id:string) => Promise<boolean>,
    startActiveTipoPatin: (categoria: any) => Promise<boolean>,
    startCerrarFaseXPatin: (temporada: any) => Promise<boolean>,
    actualizarCategoriaXNumeracion: (dato:any) => Promise<any>,
    startActivarPrueba: (prueba: any) => Promise<boolean>,
    actualizarCategoriaTemporada: (dato:any) => Promise<any>,

}




const storeApi: StateCreator<CategoriasTemporadaState> = (set) => ({

    activeCategoriaTemporada: null,
    categoriasTemporada: [],
    isLoadingCategoriaTemporada: false,
    total: 0,
    
    

    startCategoriasClearActive: async() => {
        set({ activeCategoriaTemporada: null });
    },




    startCategoriasXID: async(id) => {
        set({ isLoadingCategoriaTemporada: true });
        try {
            const data = await CategoriaTemporadaService.categoriaTemporadaXID(id);
            set({ activeCategoriaTemporada: data, isLoadingCategoriaTemporada: false });
            return true;
        } catch (error:any) {
            set({ isLoadingCategoriaTemporada: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    startCategoriasXArbitro: async(datos) => {
        try {
            const data = await CategoriaTemporadaService.categoriaTemporadaXArbitro(datos);
            set({ activeCategoriaTemporada: data, isLoadingCategoriaTemporada: false });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



    

    startActiveTipoPatin: async(categoria: any) => {
        try {
            const data = await CategoriaTemporadaService.activarTipoPatin(categoria);
            set( state => ({ 
                categoriasTemporada: state.categoriasTemporada.map( (c) => {
                    if(c.id === data.id) return data;
                    return c
                }),
            }));
            Swal.fire('Exitoso', `Patin ${data.titulo} ${(data.estado) ? 'Activado' : 'Desactivado'}`, 'success');
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },

    


    startCategoriasXTemporada: async(id) => {
        set({ isLoadingCategoriaTemporada: true });
        try {
            const data = await CategoriaTemporadaService.listadoCategoriaTemporada(id);
            set({ categoriasTemporada: data, isLoadingCategoriaTemporada: false });
            return true;
        } catch (error:any) {
            set({ isLoadingCategoriaTemporada: false });
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    startCerrarFaseXPatin: async(temporada: any) => {
        try {
            const data = await CategoriaTemporadaService.cerrarFase(temporada);
            Swal.fire('Exitoso', `Fase ${generarTituloCategoriaTemporada(temporada.fases)} Cerrada Con Exito.`, 'success');
            set( state => ({ 
                categoriasTemporada: state.categoriasTemporada.map( (c) => {
                    if(c.id === data.id) return data;
                    return c
                }),
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },




    actualizarCategoriaXNumeracion: async(dato: any) => {
        try {
            set( state => ({ 
                categoriasTemporada: state.categoriasTemporada.map( (c) => {
                    if(c.id === dato.id) return dato;
                    return c
                }),
            }));
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },


    actualizarCategoriaTemporada: async(dato: any) => {
        try {
            const data = await CategoriaTemporadaService.actualizarCategoriaTem(dato);
            Swal.fire('Exitoso', `Fase Actualizada`, 'success');
            set({ activeCategoriaTemporada: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },
    

    

    startActivarPrueba: async(prueba: any) => {
        try {
            const data = await CategoriaTemporadaService.activarPruebaTemporada(prueba);
            Swal.fire('Exitoso', `Prueba ${prueba.prueba} Activa`, 'success');
            set({ activeCategoriaTemporada: data });
            return true;
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error');
            return false;
        }
    },



});




export const useCategoriasTemporadaStore = create<CategoriasTemporadaState>()(
    devtools(
        storeApi
    )
)
