
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { DisenioPaginas } from "../../../layouts"
import { useFacturaDeportistaStore } from "../../../../store";
import { CargandoMedio, ModalFormulario, ModalFormularioDos } from "../../../components";
import { FormularioAbonosFactura, TablaAbonosRealizados, TablaInfoPagosFactura } from "../components";
import { useImagenes, useUsuarios } from "../../../../hooks";








export const ListadoPagosXDeportista = () => {


    const { id } = useParams(); 
    const { toggleModalForm, modalFormDosToggle } = useImagenes();
    const { usuario, infoActiveUsuario } = useUsuarios();

    const { facturaDeportistas, 
            activeFacturaDeportista,
            isLoadingFacturaDeportista, 
            startListadoPagosXDeportista, 
            startListadoPagosClear,
            startLimpiarFacturaActiva,
            startTotalFacturas } = useFacturaDeportistaStore();




    useEffect(() => {
        if( id ) {
            startListadoPagosXDeportista(id)
        }
        return () => { startListadoPagosClear() }
    }, [id])



    useEffect(() => {
        if( facturaDeportistas.length > 0 ) {
            startTotalFacturas(facturaDeportistas.length)
        }
        return () => { startTotalFacturas(0) }
    }, [facturaDeportistas])




    const cerrarModal = () => {
        toggleModalForm(false);
        infoActiveUsuario(null);
    }




    const cerrarModal2 = () => {
        modalFormDosToggle(false);
        startLimpiarFacturaActiva();
    }






    if(isLoadingFacturaDeportista) {
        return (
            <DisenioPaginas titulo="Listado de Pagos" url="/admin/deportistas/list" add={false} subtitulo="Administrador de pagos mensuales">
                <CargandoMedio titulo="Cargando pagos..." />
            </DisenioPaginas>
        )
    }
    



    return (

        <DisenioPaginas titulo="Listado de Pagos" url="deportistas/list" add={false} subtitulo="Administrador de pagos mensuales">

            <TablaInfoPagosFactura chagePage={null} page={0} data={facturaDeportistas} />


             {/* Modal Abono de Pagos de Mensualidad */}
            <ModalFormulario titulo="Agregar Pago" onClose={cerrarModal} valor={usuario}>
                <FormularioAbonosFactura  />
            </ModalFormulario>


            {/* Visualizar Abonos */}
            <ModalFormularioDos titulo="Abonos Realizados" onClose={cerrarModal2} valor={activeFacturaDeportista}>
                <TablaAbonosRealizados />
            </ModalFormularioDos>


        </DisenioPaginas>

    )
}
