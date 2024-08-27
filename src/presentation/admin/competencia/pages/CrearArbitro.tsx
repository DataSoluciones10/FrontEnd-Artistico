

import { useEffect } from "react";

import { useImagenes, useSistema, useUsuarios } from "../../../../hooks";
import { DisenioPaginas } from "../../../layouts"
import { FormCrearArbitros } from "../components"









export const CrearArbitro = () => {


    const { crearArbitro } = useUsuarios();
    const { listadoRegiones } = useSistema();
    const { imagen, funcionImagen } = useImagenes();


    
    useEffect(() => {
        listadoRegiones();
        return () => {
            funcionImagen(undefined);
        }
    }, [])



    const handleCrearInfo = async(value: any) => {
        const resp = await crearArbitro({...value, rol:'ARBITRO_ROL', img: imagen});
        return resp;
    }



    const initialValues = { nombre: '', cedula: '', tipo_documento: '', correo: '', movil: '', 
                            departamento: '', ciudad: '', competencia: '', patin:'' };




    return (
        <DisenioPaginas titulo="Crear Arbitro" url="arbitros/all" add={false} subtitulo="Información de Arbitro">
            <FormCrearArbitros funcion={handleCrearInfo} datos={initialValues} />
        </DisenioPaginas>
    )

}
