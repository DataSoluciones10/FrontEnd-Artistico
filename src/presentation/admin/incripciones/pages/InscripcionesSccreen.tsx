
import { useEffect, useState } from "react";

import { useForm } from '@tanstack/react-form';

import { Box, Button, Grid } from '@mui/material';
import { LoadingButton } from "@mui/lab";
import { useClubes, useCompetencias, useDeportistas } from "../../../../hooks";
import { DisenioSinBotones } from "../../../layouts"
import { AlertaConImagen, BackdropScreen, CargandoMedio } from "../../../components";
import { iconos } from "../../../../data";
import { FormularioInscripcionXClub, TablaDeInscripcion } from "../components";
import { BuscadorUsuarios } from "../../users/components";
import { useTemporadaStore } from "../../../../store";

import Swal from "sweetalert2";

import search from '../../../../assets/iconos/search.png';
import cerrado from '../../../../assets/iconos/cerrado.png';





export const InscripcionesSccreen = () => {

    const { startClubPorDirector } = useClubes();
    const { startLimpiarTemporadaActiva } = useTemporadaStore();
    const { listadoCompetencias, inscripcionActiva, crearInscripcion } = useCompetencias();
    const { deportistasQuery, chagePage, page, termino, chageTermino } = useDeportistas();
    

    const [cargando, setCargando] = useState(false);
    const [data, setData] = useState([]);
    const [compe, setCompe] = useState(null);
    const [patin, setPatin] = useState<string | null>(null);


    
    useEffect(() => {
        listadoCompetencias();
        return () => startLimpiarTemporadaActiva();
    }, [])


    useEffect(() => {
        startClubPorDirector();
    }, [])





    const handleCrearInfo = async(valor:any) => {
        const resp = await Swal.fire({
            title: 'Listado Deportistas',
            text: '¿Esta Seguro De Enviar Este Listado.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            setCargando(true);
            const resp = await crearInscripcion({...valor });
            setCargando(false);
            if( resp ){
                form.reset();
                setData([]);
                setCompe(null);
                setPatin(null);
                startLimpiarTemporadaActiva();
            }
        }
    }





    const form = useForm({
        defaultValues: { deportistas: [] as any[], club: '', patin: '', invitado: '' as any, competencia: '' },
        onSubmit: ({ value }) => handleCrearInfo(value),
    });




    return (
        <DisenioSinBotones titulo="Realizar Inscripción">

            <BackdropScreen cargando={cargando} titulo="Espere por favor estamos realizando la inscripción de sus deportistas." />

            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container spacing={2} >
                    <FormularioInscripcionXClub form={form} compe={compe}  
                        setCompe={setCompe} patin={patin} setPatin={setPatin}
                    />

                    {(!compe || !patin)  && <AlertaConImagen titulo={'Buscar Competencia...'} imagen={search} /> }

                    {(!inscripcionActiva && compe && patin)  && 
                        <AlertaConImagen titulo={'Las inscripciones no estan abiertas.'} imagen={cerrado} /> 
                    }

                    {(inscripcionActiva) &&
                    <Grid container sx={{ ml:2, mt:4, mb:1, display: 'flex', justifyContent: 'start' }}>
                        <Grid item xs={12} sm={7}>
                            {(!cargando) ? (
                                <Button type="submit" variant="contained" sx={{ color: 'white' }} startIcon={iconos['save']}>
                                    Generar Inscripción
                                </Button>
                            ) : (
                                <LoadingButton loading loadingPosition="start"
                                    startIcon={iconos['save']} variant="contained"
                                >
                                    Loading...
                                </LoadingButton>
                            )}
                        </Grid>
                    </Grid>
                    }
                </Grid>


                {(inscripcionActiva) &&
                <>
                    {(deportistasQuery.isLoading)
                    ?   <CargandoMedio titulo="Cargando Deportistas..." /> 
                    :   <>
                            <BuscadorUsuarios termino={termino} chageTermino={chageTermino} />
                            <TablaDeInscripcion selected={data} setSelected={setData} chagePage={chagePage} page={page} 
                                form={form} deportistas={deportistasQuery.data || []} 
                            />
                        </>
                    }
                </>
                }
            </form>
            <Box sx={{height:30}} />
        </DisenioSinBotones>
    ) 
}
