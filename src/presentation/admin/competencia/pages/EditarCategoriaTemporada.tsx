
import { useEffect } from 'react';
import { useParams } from "react-router-dom";

import { Box, Card, CardActionArea, Grid, Typography } from '@mui/material';
import { IOSSwitch } from '../../../../theme';
import { DisenioPaginas } from "../../../layouts";
import { CargandoMedio } from '../../../components';
import { useComponeteTemporadas } from '../../../../hooks';

import Swal from 'sweetalert2';






export const EditarCategoriaTemporada = () => {


    const { id } = useParams(); 
    const { categoriaTem, categoriTemporadaXId, activeClearCategoria, actualizarCategoriaTemporada } = useComponeteTemporadas();


    
    useEffect(() => {
        if(id){ categoriTemporadaXId(id) }
        return () => activeClearCategoria();
    }, [id])



    const handleChange = async(id:string | null, valor:boolean) => {

        if(id && valor) return;

        const resp = await Swal.fire({
            title: 'Editar Fases',
            text: `¿Esta seguro de cambiar ${(id) ? 'esta fase.' : 'de nuevo la generación de numeros.' }?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            let fase = {...categoriaTem};
            if( !id ) { fase.generar_numeros = !valor }

            if( id ) { 
                fase.fases = fase.fases.map( (item:any) => 
                    (item._id === id)
                    ? { ...item, estado: true }
                    : { ...item, estado: false }
                ) 
            }

            await actualizarCategoriaTemporada(fase);
        }
    }



    return (

        <DisenioPaginas  titulo="Editar Fases Temporada" url={1} add={false} subtitulo="Información de fases de temporada">

            {(!categoriaTem)
            ?   <CargandoMedio titulo="Cargando Información" />
            :   <Grid container>

                    <Grid sx={{display:'column', mt:2, mb:1}}>
                        <Typography variant='h2'>Generación de Numeros</Typography>
                    </Grid>
                    <Grid item xs={12} sx={{mb: 5}}>
                        <Card elevation={4} sx={{width:'100%'}}>
                            <CardActionArea onClick={() => handleChange(null, categoriaTem.generar_numeros)}>
                                <Box display="flex" justifyContent="space-between" alignItems="center" py={1} px={2}>
                                    <Typography variant="h3">GENERACIÓN DE NÚMEROS</Typography>
                                    <IOSSwitch sx={{ m: 1 }} checked={categoriaTem.generar_numeros} />
                                </Box>
                            </CardActionArea>
                        </Card>
                    </Grid>


                    <Grid sx={{display:'column', mb:1}}>
                        <Typography variant='h2'>Fases</Typography>
                    </Grid>
                    {categoriaTem.fases.map( (item:any) => (
                    <Grid item key={item._id} xs={12} sx={{mb:1}}>
                        <Card elevation={3} sx={{width:'100%'}}>
                            <CardActionArea onClick={ () => handleChange(item._id, item.estado) }>
                                <Box display="flex" justifyContent="space-between" alignItems="center" py={1} px={2}>
                                    <Typography variant="h3">{item.nombre}</Typography>
                                    <IOSSwitch sx={{m:1}} checked={item.estado} />
                                </Box>
                            </CardActionArea>
                        </Card>
                    </Grid>
                    ))}
                </Grid>
            }
            <Box sx={{height:'70px'}}/>
        </DisenioPaginas>
    )
}
