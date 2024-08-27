
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { DisenioPaginas } from "../../../layouts"
import { FormFiltroGeneralCompetencia, TablaResultadoGeneralDeportista } from "../components";
import { PruebasService } from "../../../../services";
import { useCompetencias } from "../../../../hooks";






export const GeneralXCompetenciaCategoria = () => {


    const { id } = useParams();
    const { clearCompetencia, startCompenciaPorID } = useCompetencias();
    
    const [cargando, setCargando] = useState<boolean>(false);
    const [tipoReporte, setTipoReporte] = useState<string | null>(null);
    const [pruebas, setPruebas] = useState<any[]>([]);





    useEffect(() => {
        if( id ) {
            startCompenciaPorID(id);
        }
        return () => clearCompetencia();
    }, [id])





    const handleDescargarDeportista = async(values:any) => {
        // const rama = (values.rama === 'VARON') ? 'VARONES' : 'DAMAS';
        // const nombreArchivo = `${values.categoria}-AÑOS-${rama}-${values.prueba}`;
        // const resp = await startDescargarReportePruebas({ pruebas: pruebasDeportista, datos: values, id });
        // descargarArchivo(resp.data, nombreArchivo);
        console.log('HOlis deportistas', values)
    }
    


    const handleDescargarEntidad = async(values:any) => {
        // const nombreArchivo = `REPORTE-${values.tipoReporte}`;
        // const resp = await startDescargarReporteEntidades({ pruebas: pruebasEntidad, datos: values, id });
        // descargarArchivo(resp.data, nombreArchivo);
        console.log('HOlis entidades', values)
    }





    const handleFiltrosPruebas = async(value:any) => {
        setTipoReporte(value.tipoReporte);
        setCargando( true );
        const datos = await PruebasService.generalCompetenciaXFiltros({...value, id});
        setCargando( false );
        setPruebas(datos.data);
    }



    return (

        <DisenioPaginas titulo="Puntuación General" url={1} add={false} subtitulo="Información puntuación general">
            {/* <BackdropScreen cargando={isLoadingDescarga} titulo="Espere por favor, descargando reporte de competencia." /> */}

            <FormFiltroGeneralCompetencia cargando={cargando} funcion={ handleFiltrosPruebas }
                funcionDeportista={ handleDescargarDeportista } funcionEntidad={ handleDescargarEntidad }
                deportistas={[]} entidades={[]} 
            />

            { (tipoReporte === 'DEPORTISTAS') && <TablaResultadoGeneralDeportista datos={pruebas} /> }

            {/* { (tipoReporte !== 'DEPORTISTAS') && <TablaResultadoPruebasEntidades /> } */}
        </DisenioPaginas>

    )
}
