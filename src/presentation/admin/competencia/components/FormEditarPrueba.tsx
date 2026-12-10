
import { useEffect, useState } from 'react';

import { useForm } from '@tanstack/react-form';
import { Button, Grid } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import { TFInputCronometro, TFTextField } from '../../../components';
import { usePruebas } from '../../../../hooks';
import { iconos } from '../../../../data';
import { ambos, requerido } from '../../../../helpers';

import Swal from 'sweetalert2';



// Campos de solo lectura de la prueba
const camposInfo = [
    { name:'deportista', label:'Deportista' },
    { name:'arbitro', label:'Arbitro' },
    { name:'club_inscrito', label:'Club' },
    { name:'categoria', label:'Categoria' },
    { name:'numero_competencia', label:'Numero de Competencia' },
    { name:'patin', label:'Tipo Patin' },
    { name:'prueba', label:'Prueba' },
    { name:'rama', label:'Rama' },
] as const;



export const FormEditarPrueba = () => {



    const { activePrueba, startActualizarPrueba } = usePruebas();
    const [cargando, setCargando] = useState(false);


    const form = useForm({
        defaultValues: { deportista: '', arbitro: '', categoria: '', club_inscrito: '', numero_competencia: '', patin: '', prueba: '', rama: '', tiempo: '', tiempo_real: '' },
        onSubmit: async({ value }) => {
            const resp = await Swal.fire({
                title: `Actualizar Prueba`,
                text: `¿Esta seguro de actualizar esta prueba?`,
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Si'
            });
            if( resp.value ) {
                setCargando(true);
                await startActualizarPrueba({tiempo: value.tiempo, tiempo_real: value.tiempo_real, id: activePrueba.id });
                setCargando(false);
            }
        },
    });



    useEffect(() => {
        if (activePrueba) {
            form.reset({
                arbitro: activePrueba?.arbitro?.nombre || '',
                categoria: activePrueba.categoria || '',
                club_inscrito: activePrueba.club_inscrito.entidad.nombre || '',
                deportista: activePrueba.deportista.nombre || '',
                numero_competencia: activePrueba.numero_competencia.numero_competencia || '',
                patin: activePrueba.patin || '',
                prueba: activePrueba.prueba || '',
                rama: activePrueba.rama || '',
                tiempo: activePrueba.tiempo || '',
                tiempo_real: activePrueba.tiempo_real || '',
            });
        }
    }, [activePrueba]);




    return (
        <Grid>
            <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
                <Grid container spacing={2}>

                    {camposInfo.map(({ name, label }) => (
                    <Grid item xs={12} sm={6} key={name}>
                        <form.Field name={name} validators={ambos(requerido)}>
                            {(field) => <TFTextField field={field} label={label} placeholder={label} disabled />}
                        </form.Field>
                    </Grid>
                    ))}

                    <Grid item xs={12} sm={6}>
                        <form.Field name="tiempo" validators={ambos(requerido)}>
                            {(field) => <TFInputCronometro field={field} label="Tiempo" mascara="99:99:999" size="small" />}
                        </form.Field>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                        <form.Field name="tiempo_real" validators={ambos(requerido)}>
                            {(field) => <TFInputCronometro field={field} label="Tiempo Real" mascara="99:99:999" size="small" />}
                        </form.Field>
                    </Grid>


                    <Grid item xs={12} sx={{my:3, display:'flex', justifyContent:'center'}}>
                        {(!cargando)
                        ?   <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                Editar Prueba
                            </Button>
                        :   <LoadingButton loading loadingPosition="start" startIcon={iconos['save']} variant="contained">
                                Loading...
                            </LoadingButton>
                        }
                    </Grid>
                </Grid>
            </form>
        </Grid>
    )
}
