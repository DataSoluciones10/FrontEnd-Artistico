
import { useState } from "react";

import { Box } from "@mui/material"
import { DisenioPaginas } from "../../../layouts"
import { CargandoMedio } from "../../../components";
import { BuscadorUsuarios, TablaTodosDeportista } from "../components";
import { useUsuariosTodos } from "../../../../hooks";








export const ListadoTodoDeportistas = () => {


    const { todoDeportistasQuery, chagePage, page, termino, chageTermino } = useUsuariosTodos();
    const [data, setData] = useState([]);



    return (

        <DisenioPaginas titulo="Listado de Deportistas" url="deportistas/all" add={true}>

            {(todoDeportistasQuery.isLoading)
            ?   <CargandoMedio titulo="Cargando Deportistas..." />
            :   <>
                    <BuscadorUsuarios termino={ termino } chageTermino={chageTermino} />
                    <TablaTodosDeportista
                        admin={true}
                        chagePage={ chagePage } page={ page } 
                        deportistas={todoDeportistasQuery?.data} 
                        selected={data} setSelected={setData}
                    />
                </>
            }
            <Box sx={{height:50}} />

        </DisenioPaginas>
    )
}
