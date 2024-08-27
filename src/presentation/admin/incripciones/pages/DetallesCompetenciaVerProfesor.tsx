
import { useState } from "react";
import { useParams } from "react-router-dom";

import { usePruebas } from "../../../../hooks";
import { BackdropScreen } from "../../../components"
import { DisenioPaginas } from "../../../layouts"
import { DescargasService } from "../../../../services";
import { descargarPDF } from "../../../../helpers";
import { FormFiltroPruebas, TablaResultadoPruebasDeportistas, TablaResultadoPruebasEntidades } from "../../competencia/components";





export const DetallesCompetenciaVerProfesor = () => {


    const { id } = useParams();
    const { pruebasEntidad, pruebasDeportista, listadoPruebasFiltros } = usePruebas();

    const [cargando, setCargando] = useState<boolean>(false);
    const [tipoReporte, setTipoReporte] = useState<string | null>(null);


    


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
        <DisenioPaginas titulo="Resultados de Temporada" url={`inscripcion/misins`} 
            add={false} subtitulo="Información resultados de temporada"
        >
                <BackdropScreen cargando={cargando} titulo="Espere por favor, descargando reporte de competencia." />

                <FormFiltroPruebas cargando={cargando} funcion={ handleFiltrosPruebas }
                    funcionDeportista={ handleDescargarDeportista } funcionEntidad={ handleDescargarEntidad } 
                    deportistas={pruebasDeportista} entidades={pruebasEntidad}
                />

                { (tipoReporte === 'DEPORTISTAS') && <TablaResultadoPruebasDeportistas /> }

                { (tipoReporte !== 'DEPORTISTAS') && <TablaResultadoPruebasEntidades bloquear /> }
                                
        </DisenioPaginas>
    )


    
}
