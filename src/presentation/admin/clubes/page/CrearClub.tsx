
import { DisenioPaginas } from "../../../layouts";
import { Club } from '../../../../interfaces';
import { useClubes } from '../../../../hooks';
import { FormEditarClub } from '../components/FormEditarClub';
import { Box } from "@mui/material";







export const CrearClub = () => {


    const { crearClub } = useClubes();



    const handleCrearInfo = async(value: Club) => {
        return await crearClub({ ...value });
    }



    const initialValues={ nombre: '', delegado: '', nit: '', correo: '', entidad: '', descripcion: '', 
                            movil: '', departamento: '', ciudad: '',}




    return (

        <DisenioPaginas titulo="Crear Mi Organización" url="club/miclub" add={false} subtitulo="Información De Mi Organización">
            <FormEditarClub datos={initialValues} funcion={handleCrearInfo} />

            <Box sx={{height:70}} />
        </DisenioPaginas>
    )
}
