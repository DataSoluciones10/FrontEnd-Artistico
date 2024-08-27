
import { useState } from 'react';
import { useParams } from 'react-router-dom';

import { BackdropScreen, ModalFormulario } from '../../../components';
import { FormEditarPrueba, FormFiltroPruebas, TablaResultadoPruebasDeportistas, TablaResultadoPruebasEntidades } from '../components';
import { DisenioPaginas } from "../../../layouts"
import { useImagenes, usePruebas } from '../../../../hooks';
import { DescargasService } from '../../../../services';
import { descargarPDF } from '../../../../helpers';






export const RegistroDePruebas = () => {



    const { id } = useParams();
    const { toggleModalForm } = useImagenes();
    const { activePrueba, clearActivePrueba, pruebasEntidad, pruebasDeportista, listadoPruebasFiltros } = usePruebas();

    const [cargando, setCargando] = useState<boolean>(false);
    const [tipoReporte, setTipoReporte] = useState<string | null>(null);



    const cerrarModal = () => {
        clearActivePrueba();
        toggleModalForm(false);
    }



    const handleDescargarDeportista = async(values:any) => {
        const rama = (values.rama === 'VARON') ? 'VARONES' : 'DAMAS';
        const nombreArchivo = `${values.categoria}-AÑOS-${rama}-${values.prueba}`;
        setCargando( true );
        const data = await DescargasService.descargarReportePruebas({ pruebas: pruebasDeportista, datos: values, id });
        setCargando( false );
        descargarPDF(data, nombreArchivo);
    }



    const handleDescargarEntidad = async(values:any) => {
        const nombreArchivo = `REPORTE-${values.tipoReporte}`;
        setCargando( true );
        const data = await DescargasService.descargarReporteEntidades({ pruebas: pruebasEntidad, datos: values, id });
        setCargando( false );
        descargarPDF(data, nombreArchivo);
    }



    const handleFiltrosPruebas = async(value:any) => {
        setTipoReporte(value.tipoReporte);
        setCargando( true );
        await listadoPruebasFiltros({...value, id });
        setCargando( false );
    }




    return (

        <DisenioPaginas titulo="Consultar Pruebas" url={1} add={false} subtitulo="Información de pruebas realizadas">
            <BackdropScreen cargando={cargando} titulo="Espere por favor, descargando reporte de competencia." />
            

            <FormFiltroPruebas cargando={cargando} funcion={ handleFiltrosPruebas }
                funcionDeportista={ handleDescargarDeportista } funcionEntidad={ handleDescargarEntidad } 
                deportistas={pruebasDeportista} entidades={pruebasEntidad}
            />

            { (tipoReporte === 'DEPORTISTAS') && <TablaResultadoPruebasDeportistas /> }

            { (tipoReporte !== 'DEPORTISTAS') && <TablaResultadoPruebasEntidades /> }



            <ModalFormulario titulo="Editar Prueba" onClose={cerrarModal} valor={activePrueba}>
                <FormEditarPrueba />
            </ModalFormulario>


        </DisenioPaginas>
    )
}
