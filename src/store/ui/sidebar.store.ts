import { StateCreator, create } from "zustand";
import { devtools } from "zustand/middleware";





interface SidebarState {

    isSidebarOpen: boolean;
    valorAcordion: string | false;

    toggleSidebar: () => void;
    sidebarCerrado: () => void;
    toggleAcordion: (valor: string | false) => void;


}




const storeApi: StateCreator<SidebarState> = (set) => ({

    isSidebarOpen: true,
    valorAcordion: false,


    toggleSidebar: () => {
        set(state => ({
            isSidebarOpen: !state.isSidebarOpen,
        }));
    },


    sidebarCerrado: () => {
        set({ isSidebarOpen: false });
    },


    
    toggleAcordion: (valor: string | false) => {
        set({ valorAcordion: valor })
    }



});




export const useSidebarStore = create<SidebarState>()(
    devtools(
        storeApi
    )
)
