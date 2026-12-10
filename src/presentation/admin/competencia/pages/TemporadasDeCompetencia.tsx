
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { Grid } from "@mui/material";
import { DisenioDespliegue } from "../../../layouts"
import { useCompetencias, useTemporadasHook, useValidarRoles } from "../../../../hooks";
import { AlertaInformativa, CardSencillo, CargandoMedio } from "../../../components";







export const TemporadasDeCompetencia = () => {


    const navigate = useNavigate();
    const { competencia } = useParams(); 
    const { isAdminRol } = useValidarRoles();
    const { handleChangeActivarTemporada, handleInfoTemporada } = useTemporadasHook();
    const { temporadas, startListadoXCompetencias, loadingTemporada } = useCompetencias();



    useEffect(() => {
        if(competencia){
            startListadoXCompetencias(competencia);
        }
    }, [competencia])
    


    const handleCrearTemporada = () => {
        navigate(`/admin/temporada/${competencia}/create`)
    }



    const handleGoRoute = () => {
        navigate('/admin/competencia/miss');
    }


    const menu = [ 
        { title: 'Crear Temporada', action: handleCrearTemporada, icon: 'plus' },
        { title: 'Pagina Anterior', action: handleGoRoute, icon: 'back' },
    ];





    if(loadingTemporada){
        return (
            <DisenioDespliegue titulo="Listado Temporadas" subtitulo="Listado de Temporadas" menu={menu} despliegue={isAdminRol()}>
                <CargandoMedio titulo="Cargando Temporadas..." />
            </DisenioDespliegue>
        )
    }




    return (
        
        <DisenioDespliegue titulo="Listado Temporadas" subtitulo="Listado de Temporadas" menu={menu} despliegue={isAdminRol()}>
            {(temporadas.length > 0)
            ?   <Grid container spacing={2}>
                    {temporadas.map( (t: any) => (
                    <CardSencillo key={t.id} item={t} handleAction={handleInfoTemporada} handleFuncion={handleChangeActivarTemporada} />
                    ))
                    }
                </Grid>
            
            :    <AlertaInformativa titulo="No hay temporadas creadas por el momento..."/>
            }
        </DisenioDespliegue>
    )
}
