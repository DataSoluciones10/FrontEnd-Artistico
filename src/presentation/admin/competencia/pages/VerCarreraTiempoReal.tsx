
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

import { Avatar, Box, Grid, Stack, Typography } from '@mui/material';
import { iconos } from '../../../../data';
import { useComponeteTemporadas, usePruebas } from '../../../../hooks';
import { CargandoScreen } from '../../../components';
import { useSocketStore } from '../../../../store';
import { TarjetasCompetenciaTiempoReal } from '../components';



export const VerCarreraTiempoReal = () => {
    // const users = Array.from(Array(12)); 

    const { id } = useParams();
    const { categoriaTem, isLoadingCategoriaTemporada, categoriTemporadaXId, activeClearCategoria } = useComponeteTemporadas();
    const { pruebasDeportista, listadoPruebasFiltros, clearActiveListPruebas } = usePruebas();

    const { socket } = useSocketStore();
    const [reportes, setReportes] = useState<any>([]);



    useEffect(() => {
        if( id ){ categoriTemporadaXId(id); }
        return () => activeClearCategoria();
    }, [id])



    useEffect(() => {
        if( id && categoriaTem ){
            listadoPruebasFiltros({
                id, tipoReporte:'DEPORTISTAS',
                rama: categoriaTem.rama_activa,
                categoria: categoriaTem.categoria_activa,
                prueba: categoriaTem.prueba_activa,
            });
        }
    }, [id, categoriaTem])




    useEffect(() => {
        if(pruebasDeportista){
            setReportes( pruebasDeportista );
        }
        return () => clearActiveListPruebas('DEPORTISTAS');
    }, [pruebasDeportista])





    useEffect(() => {
         // Unirse a la sala correspondiente
        socket?.emit('join-room', id);
        // Recibir Nuevo Listado de Pruebas
        socket?.on('pruebas-categoria', (pruebas:any) => { setReportes([...pruebas]) })
        return () => { 
            // socket?.leave(categoriaTem.categoria_temporada);
            socket?.off('pruebas-categoria');
        };
    }, [socket])




    const datos_prueba = [
        { icono: 'genero', titulo: 'Rama:', valor: categoriaTem?.rama_activa || 'No hay datos' },
        { icono: 'edad', titulo: 'Categoria:', valor: `${categoriaTem?.categoria_activa} años` || 'No hay datos' },
        { icono: 'tiempo', titulo: 'Prueba:', valor: categoriaTem?.prueba_activa || 'No hay datos' },
        { icono: 'distancia', titulo: 'Distancia:', valor: categoriaTem?.metros_activa || 'No hay datos' },
    ]




    if(isLoadingCategoriaTemporada && !categoriaTem) {
        return (
            <Box sx={{height:'100vh', width:'100%'}}>
                <CargandoScreen titulo="Cargando Información..." color="white" />
            </Box>
        )
    }



    return (
        <Box className="fondo-tiemporeal" >

            <Grid container className='info-prueba'>
                {datos_prueba.map( item => (
                    <Grid key={item.titulo} item sx={{borderRadius:'30px', display:'flex', alignItems:'center', mr:3}}>
                        <Stack  direction="row" alignItems='center' spacing={1}>
                            <Avatar sx={{width:35, height:35, background:'white' }}>
                                { React.cloneElement(iconos[item.icono], {style:{fontSize:25, color:'#262254'} })}
                            </Avatar>
                            <Typography variant='h2'>{ item.titulo }</Typography>
                            <Typography sx={{fontWeight:'lighter'}}>{ item.valor }</Typography>
                        </Stack>
                    </Grid>
                ))}
            </Grid>

            {(reportes.length > 0)
            ?   <Grid container spacing={4} sx={{mt:1, height:'100%'}}>
                    <Grid item xs={4}>
                        <Grid container spacing={1.5}>
                        {reportes?.slice(0, 9).map((item:any, index:any) => (
                            <TarjetasCompetenciaTiempoReal key={item.id} deportista={item} numero={index + 1} />
                        ))}
                        </Grid>
                    </Grid>

                    <Grid item xs={4}>
                        <Grid container spacing={1.5}>
                        {reportes?.slice(9, 18).map((item:any, index:any) => (
                            <TarjetasCompetenciaTiempoReal key={item.id} deportista={item} numero={index + 10} />
                        ))}
                        </Grid>
                    </Grid>

                    <Grid item xs={4}>
                        <Grid container spacing={1.5}>
                        {reportes?.slice(18, 27).map((item:any, index:any) => (
                            <TarjetasCompetenciaTiempoReal key={item.id} deportista={item} numero={index + 19} />
                        ))}
                        </Grid>
                    </Grid>
                </Grid>


            // {(reportes.length > 0)
            // ?   <Grid container sx={{pt:2, width:'100%', display:'flex', justifyContent:'center', overflow:'hidden'}}>
            //         <Grid container sx={{height:'215px', display:'flex', justifyContent:'center', alignItems:'end'}}>
            //             {reportes[1] && (
            //                 <PodiumComponent
            //                     image={plata} 
            //                     deportista={reportes[1]} 
            //                     heigthImg={'30%'} 
            //                     heigthAvatar={'59%'} 
            //                     color={'rgba(192, 192, 192, 0.5)'}
            //                 />
            //             )}
            //             {reportes[0] && (
            //                 <PodiumComponent
            //                     image={oro} 
            //                     deportista={reportes[0]} 
            //                     heigthImg={'33%'} 
            //                     heigthAvatar={'67%'} 
            //                     color={'rgba(255, 215, 0, 0.5)'}
            //                 />
            //             )}
            //             {reportes[2] && (
            //                 <PodiumComponent
            //                     image={bronce} 
            //                     deportista={reportes[2]} 
            //                     heigthImg={'30%'} 
            //                     heigthAvatar={'52%'} 
            //                     color={'rgba(205, 127, 50, 0.5)'}
            //                 />
            //             )}
            //         </Grid>

            //         <LineaSeparadora padding={10} bottom={3} top={1} />
            //         <Masonry spacing={1.5} columns={{xs:3}}>
            //             {reportes?.slice(3).map((item:any, index:any) => (
            //                 <TarjetasCompetenciaTiempoReal 
            //                     key={item.id}
            //                     deportista={item}
            //                     numero={index + 4}  
            //                     fondo={0}
            //                 />
            //             ))}
            //         </Masonry>
            //     </Grid>


            :   <Grid container sx={{height:'100%', width:'100%', display:'flex', justifyContent:'center', alignItems:'center'}}>
                    <Typography sx={{fontSize:'25px', fontWeight:'bold'}}>Preparando para Competir...</Typography>
                </Grid>
            }
        </Box>
    )
}