
import { useRef } from "react";

import { Usuario } from "../../interfaces";
import { AuthService, UsuariosService } from "../../services";
import { useImagenes } from "../ui/useImagenes";
import { useAuthStore, useModalStore } from "../../store";
import { useUsuarios } from "../store/useUsuarios";
import { getEnvVariables, urlToBase64 } from "../../helpers";


import Swal from "sweetalert2";
const { VITE_APP_API_URL: url } = getEnvVariables();




export const usePerfilUsuario = () => {


    const sigCanvas = useRef<any>(null);
    const { updateUsuario } = useUsuarios();
    const usuario = useAuthStore(state => state.usuario);
    const { startUpdateFirma } = useAuthStore();
    const { imagen, toggleModalForm, modalFormDosToggle } = useImagenes();
    const { modalNoCierraToggle, modalFormTresToggle } = useModalStore();




    const abrirPerfil = () => {
        modalFormTresToggle(true);
    }



    const abrirCorreo = () => {
        toggleModalForm(true);
    }



    const abrirPassword = () => {
        modalFormDosToggle(true);
    }


    const cerrarModal = () => {
        toggleModalForm(false);
    }

    
    const cerrarModal2 = () => {
        modalFormDosToggle(false);
    }


    const cerrarModal3 = () => {
        modalFormTresToggle(false);
    }



    const limpiarFirma = () => sigCanvas.current.clear();



    const abrirFirma = async() => {
        modalNoCierraToggle(true);
        if( usuario?.firma ) {
            const firmaa = await urlToBase64(`${url}/uploads/firmas/${usuario?.firma}`)
            sigCanvas.current.fromDataURL(firmaa);
        } else {
            sigCanvas.current?.clear();
        }
    }




    const guardarFirma = () => {
        const canvas = sigCanvas.current.getCanvas();
        canvas.getContext('2d', { willReadFrequently: true });
        const firma = canvas.toDataURL('image/png');

        if(firma.length === 5110 ) {
            return Swal.fire('Error', 'Dibuje la firma por favor', 'error');
        }
        startUpdateFirma(firma)
    };



    const handleUpdateInfo = async(value: Usuario) => {
        const resp = await Swal.fire({
            title: 'Editar Perfil',
            text: '¿Esta seguro de editar tu perfil.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const resp = await updateUsuario({...value, id: usuario?.id, img: imagen});
            if( resp ){
                return false;
            }
        }
    }




    const handleChangeEmail = async(correo: string) => {
        const resp = await Swal.fire({
            title: 'Editar Correo',
            text: '¿Esta seguro de editar tu correo.?',
            icon: 'question',
            showCancelButton: true,
            confirmButtonText: 'Si'
        });
        if( resp.value ) {
            const { msg } = await UsuariosService.updateCorreoUsuario(correo);
            Swal.fire('Exitoso', msg, 'success')
        }
    }



    const handleChangePassword = async(value: any) => {
        try {
            const resp = await Swal.fire({
                title: 'Cambiar Password',
                text: '¿Esta seguro de cambiar tu password.?',
                icon: 'question',
                showCancelButton: true,
                confirmButtonText: 'Si'
            }); 
            if( resp.value ) {
                const { msg } = await AuthService.actualizarPassword(value);
                Swal.fire('Exitoso', msg, 'success');
                return true;
            }
        } catch (error:any) {
            Swal.fire('Error', error.message, 'error')
            return false;
        }
    }









    return {
        sigCanvas,

        abrirCorreo,
        abrirPassword,
        abrirFirma,
        cerrarModal,
        cerrarModal2,
        limpiarFirma,
        guardarFirma,
        abrirPerfil,
        cerrarModal3,

        handleUpdateInfo,
        handleChangeEmail,
        handleChangePassword,
    }





}