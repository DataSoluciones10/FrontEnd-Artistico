import { useImagenStore, useModalStore, useSidebarStore } from "../../store";




export const useImagenes = () => {


    const imagen = useImagenStore(state => state.imagen);
    const funcionImagen = useImagenStore(state => state.valorImagen);
    const modalForm = useModalStore(state => state.modalForm);
    const modalFormDos = useModalStore(state => state.modalFormDos);

    

    const modalImagen = useModalStore(state => state.modalImagen);
    const toggleModalForm = useModalStore(state => state.modalFormToggle);
    const modalFormDosToggle = useModalStore(state => state.modalFormDosToggle);
    const toggleModalImg = useModalStore(state => state.modalImagenToggle);


    const valorAcordion = useSidebarStore(state => state.valorAcordion);
    const toggleAcordion = useSidebarStore(state => state.toggleAcordion);

    


    return  {
        // Estados
        imagen,
        modalForm,
        modalImagen,
        valorAcordion,
        modalFormDos,



        // Metodos
        funcionImagen,
        toggleModalForm,
        toggleModalImg,
        toggleAcordion,
        modalFormDosToggle,
    }
}