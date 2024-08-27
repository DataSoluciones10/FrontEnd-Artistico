
import { useEffect } from "react";

import { Box, Grid } from "@mui/material"
import { useAuthStore } from "../../../../store";
import { useImagenes, usePerfilUsuario, useSistema } from "../../../../hooks";
import { CambiarCorreo, CambiarPassword, FormularioUser } from "../components";
import { AcordionConfiguracion, ModalFormTres, ModalFormulario, ModalFormularioDos, ModalNoCierra } from "../../../components";
import SignaturePad from 'react-signature-canvas';





export const MiPerfilScreen = () => {


    const { startLoadingCitys } = useSistema();
    const usuario = useAuthStore(state => state.usuario);
    const { funcionImagen } = useImagenes();
    const { sigCanvas, abrirCorreo, abrirPassword, abrirFirma, cerrarModal, cerrarModal2, 
            limpiarFirma, guardarFirma, abrirPerfil, cerrarModal3 } = usePerfilUsuario();


    useEffect(() => {
        if(usuario){
            funcionImagen(usuario.img);
            startLoadingCitys(usuario.departamento);
            // setFirmaUser( usuario?.firma ?? null );
        }
        return () => funcionImagen(undefined);
    }, [usuario]);




    const initialValues = (usuario) 
    ?   {
            nombre: usuario.nombre || '',
            tipo_documento: usuario.tipo_documento || '',
            cedula: usuario.cedula || '',
            movil: usuario.movil || '',
            departamento: usuario.departamento || '',
            ciudad: usuario.ciudad || '',
        }
    :   {};


    const initialCorreo = (usuario) 
    ?   { correo: usuario.correo || '' }
    :   {};




    const menu = [
        { titulo: 'Editar Perfil', subtitulo: 'edita tus datos personal', icono: 'profile', funcion: abrirPerfil },
        { titulo: 'Editar Correo', subtitulo: 'edita tu correo electronico', icono: 'correo', funcion: abrirCorreo },
        { titulo: 'Editar Contraseña', subtitulo: 'cambia tu contraseña con frecuencia', icono: 'password', funcion: abrirPassword },
        { titulo: 'Modificar Firma', subtitulo: 'edita tu firma personal', icono: 'firma', funcion: abrirFirma },
    ]




    return (

        <Grid container sx={{background:'white', height:'100%', p:4, display:'flex', justifyContent:'center'}}>

            <Grid item xs={10}>
                <AcordionConfiguracion titulo="Configuraciones de Perfil" items={ menu } />
                <Box sx={{height:70}} />
            </Grid>


            <ModalFormTres titulo="Editar Perfil" onClose={cerrarModal3} valor={usuario}>
                <FormularioUser datos={initialValues} update={true} />
            </ModalFormTres>


            <ModalFormulario titulo="Editar Correo" onClose={cerrarModal} valor={usuario}>
                <CambiarCorreo datos={initialCorreo} update={true} />
            </ModalFormulario>

            
            <ModalFormularioDos titulo="Editar Contraseña" onClose={cerrarModal2} valor={usuario}>
                <CambiarPassword />
            </ModalFormularioDos>
            

            <ModalNoCierra titulo="Modificar Firma" botones={true} funcion={ guardarFirma } funcion2={ limpiarFirma } >
                <SignaturePad 
                    ref={sigCanvas}
                    canvasProps={{className: 'signatureCanvas'}}
                    penColor="black"
                />
            </ModalNoCierra>

        </Grid>
    )
}
