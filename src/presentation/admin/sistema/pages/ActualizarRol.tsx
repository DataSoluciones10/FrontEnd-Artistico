
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

import * as Yup from 'yup';
import { Form, Formik } from 'formik';

import { Button, Grid } from '@mui/material';
import { DisenioPaginas } from "../../../layouts";
import { CargandoMedio, SelectNormal, TextFormField } from '../../../components';

import { Roles } from '../../../../interfaces';
import { iconos } from '../../../../data';
import { useSistema } from '../../../../hooks';

import Swal from 'sweetalert2';





export const ActualizarRol = () => {


    const { id } = useParams(); 
    const { rol, startRolPorID, clearActiveRol, editarRol } = useSistema();
    
    

    useEffect(() => {
        if( id ) {
            startRolPorID(id);
        }
        return () => clearActiveRol();
    }, [id])



    const handleUpdateInfo = async(value: Roles) => {
        const resp = await Swal.fire({
            title: 'Actualizar Rol',
            text: '¿Esta Seguro De Actualizar Este Rol.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await editarRol({...value, id});
            if( resp ){
                console.log('hacer accion');
            }
        }
    }




    return (

        <DisenioPaginas titulo="Editar Rol" url="rol/list" add={false} subtitulo="Información de Rol">
            {(!rol)

            ?   <CargandoMedio titulo="Cargando Información" />

                :<Formik
                    initialValues={{
                        nombre: rol.nombre ?? '',
                        name: rol.name ?? '',
                        estado: rol.estado || false,
                    }}
                    onSubmit={ ( values: Roles ) => {
                        handleUpdateInfo(values);
                    }}
                    validationSchema={
                        Yup.object({
                            nombre: Yup.string()
                                    .min(3, 'El nombre debe de ser de 3 caracteres o mas')
                                    .max(100, 'El nombre debe de ser maximo de 100 caracteres')
                                    .required('Campo Requerido'),
                            name: Yup.string()
                                    .required('Campo Requerido'),
                            estado: Yup.boolean()
                                    .required('Campo Requerido'),
                        })
                    }
                >
                { () => (

                    <Form>
                    <Grid container spacing={2} >

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Nombre del Rol" 
                                type="text" 
                                placeholder='Nombre del Rol' 
                                fullWidth
                                name="nombre"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <TextFormField
                                label="Full Rol" 
                                type="text" 
                                placeholder='Full Rol' 
                                fullWidth
                                name="name"
                            />
                        </Grid>

                        <Grid item xs={12} sm={6}>
                            <SelectNormal
                                label="Estado" 
                                type="text" 
                                placeholder='Estado' 
                                fullWidth
                                name="estado"
                                options={[
                                    {name:'Activo', valor:true}, 
                                    {name:'Inactivo', valor:false}
                                ]}
                            />
                        </Grid>
                        
                        <Grid container sx={{ ml:2, my:4, display:'flex', justifyContent:'start' }}>
                            <Grid item xs={ 6 } sm={ 3 }>
                                <Button type="submit" variant="contained" sx={{color:'white'}} startIcon={ iconos['save']}>
                                    Editar
                                </Button>
                            </Grid>
                        </Grid>

                    </Grid>
                    </Form>
                )}
                </Formik>
            }
        </DisenioPaginas>

        
    )


}
