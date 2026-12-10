
import { useEffect } from 'react';

import { useForm } from '@tanstack/react-form';
import { Button, Grid } from '@mui/material';
import LoadingButton from '@mui/lab/LoadingButton';
import { TFAutocompleteMultiple } from '../../../components';
import { useImagenes, useUsuarios } from '../../../../hooks';
import { iconos } from '../../../../data';
import { ambos, minimoItems } from '../../../../helpers';
import { DeportistasService } from '../../../../services';
import { useMutation, useQueryClient } from '@tanstack/react-query';
// import { useAsignacionProfesores } from '../../../../hooks/cache/deportistas/useAsignacionProfesores';
import Swal from 'sweetalert2';





export const FormAsignarProfesorSimultaneo = ({ selected, setSelected, cargando, setCargando }:any) => {


    const queryClient = useQueryClient(); 
    const { profesores, adminAndProfesores } = useUsuarios();
    const { toggleModalForm } = useImagenes();


    useEffect(() => {
        adminAndProfesores();
    }, [])




    const mutationDeportista = useMutation({
        mutationFn: DeportistasService.asignarProfesoresSimultaneo,
        onMutate: () => {
            setCargando(true);
        },
        onSuccess: () => {
            queryClient.removeQueries({
                queryKey: ['deportistas'],
            });
            setCargando(false);
            setSelected([]);
            toggleModalForm(false);
        },
        onError: (error) => {
            Swal.fire('Error', error.message, 'error');
            setCargando(false);
        }
    });



    const handleCrearInfo = async(value:any) => {
        if( selected.length < 1) { return Swal.fire('Error', 'Debe seleccionar al menos un deportista.', 'error') }

        const resp = await Swal.fire({
            title: 'Asignación de Profesores',
            text: '¿Esta seguro de realizar esta asignación.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            // const resp = await DeportistasService.asignarProfesoresSimultaneo({profesores: value.profesores, deportistas: selected});
            mutationDeportista.mutate({profesores: value.profesores, deportistas: selected});
        }
    }



    const form = useForm({
        defaultValues: { profesores: [] as string[] },
        onSubmit: ({ value }) => handleCrearInfo(value),
    });



    return (

        <form onSubmit={(e) => { e.preventDefault(); form.handleSubmit(); }}>
            <Grid container spacing={2} >
                <Grid item xs={12}>
                    <form.Field name="profesores" validators={ambos(minimoItems(1, 'Debe seleccionar por lo menos una profesor'))}>
                        {(field) => <TFAutocompleteMultiple field={field} label="Profesores" options={profesores} />}
                    </form.Field>
                </Grid>

                <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'center' }}>
                    <Grid item xs={6}>
                        {(!cargando) 
                        ?   <Button type="submit" variant="contained" fullWidth sx={{color:'white'}} startIcon={ iconos['save']}>
                                Asignar
                            </Button>
                        :   <LoadingButton loading loadingPosition="start" fullWidth startIcon={iconos['save']} variant="contained">
                                Loading...
                            </LoadingButton>
                        }
                    </Grid>
                </Grid>
            </Grid>
        </form>
    )
}
