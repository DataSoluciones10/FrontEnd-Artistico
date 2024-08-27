
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"

import { Accordion, AccordionDetails, AccordionSummary, Grid, Typography } from '@mui/material';
import { DisenioPaginas } from "../../../layouts";
import { useCompetencias, useComponeteTemporadas, useValidarRoles } from "../../../../hooks";
import { AcordionTemporadas } from '../components/AcordionTemporadas';
import { BackdropScreen, CargandoMedio } from "../../../components";
import { iconos, tipoPatin } from "../../../../data";
import { EditarTemporada } from "./EditarTemporada";





export const DetallesTemporada = () => {


    const { temporada:temp } = useParams();
    const { isAdminRol } = useValidarRoles();
    const { temporada, startActiveTemporada, deleteActiveTemporada } = useCompetencias();
    const { isLoadingCategoriaTemporada, categoriasTemporada, listadoCategoriaTemporada, } = useComponeteTemporadas();

    const [cargandoMedio, setCargandoMedio] = useState(false);




    useEffect(() => {
        if(temp) {
            listadoCategoriaTemporada(temp);
            startActiveTemporada(temp);
        }
        return () => deleteActiveTemporada();
    }, [temp])
    




    if(isLoadingCategoriaTemporada) {
        return (
            <DisenioPaginas titulo="Configuración de Temporada" url={`competencia/${temporada?.competencia}/temporadas`} add={false} 
                subtitulo="Información de Temporada">
                <CargandoMedio titulo="Cargando información de temporada..." />
            </DisenioPaginas>
        )
    }



    return (

        <DisenioPaginas titulo="Configuración de Temporada" url={`competencia/${temporada?.competencia}/temporadas`} add={false} 
            subtitulo="Información de Temporada">

            <BackdropScreen cargando={cargandoMedio} titulo="Espere por favor estamos realizando la numeración de deportistas." />


            <Grid container sx={{display:'flex', alignItems:'stretch'}}>
                {categoriasTemporada
                .sort((a, b) => tipoPatin.indexOf(a.titulo) - tipoPatin.indexOf(b.titulo))
                .map( (c) => (
                    <AcordionTemporadas setCargandoMedio={setCargandoMedio} key={c.titulo} item={c}/>
                ))}
            </Grid>

            {(isAdminRol()) &&
            <Grid container sx={{mt:4, pb:5}}>
                <Accordion elevation={3} sx={{width:'100%', py:1}}>
                    <AccordionSummary expandIcon={iconos['expandir']} >
                        <Typography variant="h3" sx={{color:'black', fontSize:'15px'}}>EDITAR TEMPORADA</Typography>
                    </AccordionSummary>

                    <AccordionDetails sx={{mt:1}}>
                        <EditarTemporada />
                    </AccordionDetails>
                </Accordion>
            </Grid>
            }

        </DisenioPaginas>
    )
}
