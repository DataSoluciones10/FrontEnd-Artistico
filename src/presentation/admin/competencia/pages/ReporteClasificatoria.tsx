
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { Box } from '@mui/material';
import { AlertaInformativa, BackdropScreen } from '../../../components';
import { FormFiltroPruebas, ResultadosClasificatorias } from '../components';
import { DisenioPaginas } from "../../../layouts"
import { useClasificatoriaStore } from '../../../../store';
import { DescargasService } from '../../../../services';
import { descargarPDF } from '../../../../helpers';







export const ReporteClasificatoria = () => {

    


    const { id } = useParams();
    const { clasificatoriasXJuez, listadoClasificatoriaXFiltro, clearActiveListClasificatorias } = useClasificatoriaStore();
    const [cargando, setCargando] = useState<boolean>(false);




    useEffect(() => {
        console.log('Hola Wey')
        return () => { clearActiveListClasificatorias() }
    }, [clearActiveListClasificatorias]);





    const handleDescargarDeportista = async(values:any) => {
        const rama = (values.rama === 'VARON') ? 'VARONES' : 'DAMAS';
        const nombreArchivo = `${values.categoria}-AÑOS-${rama}-${values.prueba}`;
        setCargando( true );
        const data = await DescargasService.descargarReporteClasificatoria({ pruebas: clasificatoriasXJuez, datos: values, id });
        setCargando( false );
        descargarPDF(data, nombreArchivo);
    }





    const handleFiltrosClasificatoria = async(value:any) => {
        setCargando( true );
        await listadoClasificatoriaXFiltro({...value, id });
        setCargando( false );
    }






    return (

        <DisenioPaginas titulo="Consultar Clasificatoria" url={1} add={false} subtitulo="Información de resultados clasificatoria">
            <BackdropScreen cargando={cargando} titulo="Espere por favor, descargando reporte de clasificatoria." />

            <FormFiltroPruebas cargando={cargando} funcion={ handleFiltrosClasificatoria }
                funcionDeportista={ handleDescargarDeportista } clasificatoria={clasificatoriasXJuez.length > 0}
            />

            {(clasificatoriasXJuez.length > 0) 
            ?   <ResultadosClasificatorias />
            :   <AlertaInformativa titulo="No hay reporte de clasificatorias por el momento..."/>
            }


            {/* <ModalFormulario titulo="Editar Prueba" onClose={cerrarModal} valor={activePrueba}>
                <FormEditarPrueba />
            </ModalFormulario> */}
            <Box sx={{height:70}} /> 
        </DisenioPaginas>
    )
}
