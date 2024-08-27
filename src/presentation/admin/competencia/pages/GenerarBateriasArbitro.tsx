
import { Box } from "@mui/material";
import { GenerarBateriasService } from "../../../../services";
import { DisenioSinBotones } from "../../../layouts";
import { GeneracionBaterias } from '../views';






export const GenerarBateriasArbitro = () => {


    const handleGenerarInfo = async(cantidad:string) => {
        const resp = await GenerarBateriasService.generarBateriasArbitro({cantidad});
        return resp;
    }


    return (

        <DisenioSinBotones titulo="Generar Baterias" subtitulo="Generar baterias por competencia y temporada">
            <GeneracionBaterias funcion={handleGenerarInfo} />
            <Box sx={{height:70}} />
        </DisenioSinBotones>
    )
    
}
