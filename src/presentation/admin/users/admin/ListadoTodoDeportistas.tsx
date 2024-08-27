
import { Box } from "@mui/material"
import { DisenioPaginas } from "../../../layouts"
import { CargandoMedio } from "../../../components";
import { BuscadorUsuarios, TablaMisDeportistas } from "../components";
import { useUsuariosTodos } from "../../../../hooks";





export const ListadoTodoDeportistas = () => {


    const { todoDeportistasQuery, chagePage, page, termino, chageTermino } = useUsuariosTodos();



    return (

        <DisenioPaginas titulo="Listado de Deportistas" url="deportistas/all" add={true}>

            {(todoDeportistasQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando Deportistas..." />
            :   <>
                    <BuscadorUsuarios termino={ termino } chageTermino={chageTermino} />
                    <TablaMisDeportistas 
                        admin={true}
                        chagePage={ chagePage } page={ page } 
                        deportistas={todoDeportistasQuery?.data} 
                    />
                </>
            }
            <Box sx={{height:50}} />

        </DisenioPaginas>
    )
}
