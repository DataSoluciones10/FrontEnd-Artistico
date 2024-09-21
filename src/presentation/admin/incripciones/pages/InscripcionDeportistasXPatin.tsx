
import { useEffect } from "react";
import { useParams } from "react-router-dom";

import { useComponeteTemporadas, useInscricionesCompetencia, useInscripcionTemporada, } from "../../../../hooks";
import { DisenioPaginas } from "../../../layouts"
import { CargandoMedio, ModalFormularioDos } from "../../../components";
import { BuscadorInscripciones, FormInscribirNuevoDeportista, TablaInscripcionesXPatin } from "../components";
import { BackdropScreen } from '../../../components/components/BackdropScreen';





export const InscripcionDeportistasXPatin = () => {
    

    const { id } = useParams();
    const { categoriaTem, activeClearCategoria, categoriTemporadaXId } = useComponeteTemporadas();
    const { data, setData, cargando, cerrarModal, handleDescargarArchivo, handleCrearNuevoDeportista } = useInscripcionTemporada();
    const { inscripcionesQuery, chagePage, page, termino, chageTermino } = useInscricionesCompetencia();


    
    useEffect(() => {
        if( id ){ categoriTemporadaXId(id) }
        return () => activeClearCategoria();
    }, [id]);



    const menuBotones = [
        {icono:'plus', funcion:handleCrearNuevoDeportista, disabled:(categoriaTem) ? !categoriaTem.generar_numeros : true },
        // {icono: 'eliminar', funcion: handleEliminarInscripciones, disabled:(data.length < 1)},
        {icono: 'descargar', funcion:() => handleDescargarArchivo({id}), disabled:false},
    ]




    return (

        <DisenioPaginas url={1} add={false} subtitulo="Información de Temporada"
            titulo={(categoriaTem) ? `Patin ${categoriaTem.label}` : "Tipo Patin..."}>

            <BackdropScreen cargando={cargando} titulo='Esto puede tomar unos segundos...' />


            {(inscripcionesQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando Deportistas..." />
            :   <>
                    <BuscadorInscripciones termino={ termino } chageTermino={chageTermino} menu={menuBotones} />
                    <TablaInscripcionesXPatin  data={data} setData={setData}
                        deportistas={inscripcionesQuery?.data} chagePage={ chagePage } page={ page }  
                    />
                </>
            }
            

            <ModalFormularioDos titulo="Inscripción Extraordinaria" onClose={cerrarModal} valor={{}}>
                <FormInscribirNuevoDeportista />
            </ModalFormularioDos>
            
        </DisenioPaginas> 
    ) 
}
