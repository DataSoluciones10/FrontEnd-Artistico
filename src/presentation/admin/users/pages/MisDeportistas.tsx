
import { useState } from "react";

import { Box,   Button,   ButtonGroup,   Grid } from "@mui/material";
import { BackdropScreen, CargandoMedio, ModalFormulario, ModalFormularioDos } from "../../../components";
import { DisenioPaginas } from "../../../layouts";
import { useDeportistas, useImagenes, useUsuarios } from "../../../../hooks";
import { BuscadorUsuarios, CertificacionDeportiva, FBAUsuariosExcel, TablaMisDeportistas } from "../components";
import { useDeportistaStore } from "../../../../store";
import { FormAsignarProfesorSimultaneo } from "../../opcion_deportistas/components";

import Swal from "sweetalert2";





export const MisDeportistas = () => {


    const { modalFormDosToggle, toggleModalForm } = useImagenes();
    const { usuario, infoActiveUsuario } = useUsuarios();
    const { deportistasQuery, chagePage, page, termino, chageTermino } = useDeportistas();
    const crearDeportistaExcel = useDeportistaStore( state => state.startCrearDeportistaExcel );

    const [cargando, setCargando] = useState(false);
    const [data, setData] = useState([]);



    const handleFileChange = async( e:any ) => {
        if(e.target.files.length > 0) {
            const resp = await Swal.fire({
                title: 'Crear con Excel',
                text: '¿Esta seguro de enviar este listado de deportistas.?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Si'
            });
            if( resp.value ) {
                setCargando(true);
                await crearDeportistaExcel(e.target.files[0])
                setCargando(false);
            }
        }
        e.target.value = null;
    }



    const cerrarModal = () => {
        toggleModalForm(false);
    }


    const cerrarModal2 = () => {
        modalFormDosToggle(false);
        infoActiveUsuario(null);
    }




    const handleAsignarProfesor = async() => {
        toggleModalForm(true);
    }





    return (

        <DisenioPaginas titulo="Listado de Deportistas" url="deportista/create" add={true}>
            <BackdropScreen cargando={cargando} titulo="Espere por favor estamos generando su solicitud." />


            <Grid container>
                {(deportistasQuery.isLoading)
                ?   <CargandoMedio titulo="Cargando Deportistas..." />
                :   <>
                        <BuscadorUsuarios termino={ termino } chageTermino={chageTermino} />
                        <ButtonGroup size="small" variant="contained" sx={{mt:2, width:'100%', mb:3, display:'flex', justifyContent:'start', boxShadow:'none'}} disabled={data.length < 1}>
                            <Button onClick={ () => handleAsignarProfesor() }>Asignar Profesor</Button>
                        </ButtonGroup>

                        <TablaMisDeportistas deportistas={deportistasQuery.data || []}
                            chagePage={chagePage} page={page} selected={data} setSelected={setData}
                        />
                    </>
                }
            </Grid>


            <Box sx={{height:50}} />

            {/* Modal para certificado deportivo */}
            <ModalFormularioDos titulo="Certificado Deportivo" onClose={cerrarModal2} valor={usuario}>
                <CertificacionDeportiva />
            </ModalFormularioDos>


            {/* Modal para la asignacion de profesores */}
            <ModalFormulario titulo="Asignar Profesores" onClose={cerrarModal} valor={{}}>
                <FormAsignarProfesorSimultaneo selected={data} setSelected={setData} cargando={cargando} setCargando={setCargando} />
            </ModalFormulario>

            <FBAUsuariosExcel funcion={ handleFileChange } /> 
        </DisenioPaginas>

    )
}
