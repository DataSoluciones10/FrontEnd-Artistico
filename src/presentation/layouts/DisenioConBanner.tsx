
import { Grid, Typography } from "@mui/material"




export const DisenioConBanner = ({ children, categoria=null, }: any) => {


    const competencia = (categoria) 
        ?   `${categoria.competencia?.nombre} - ${categoria.temporada?.nombre}` 
        :   'Cargando Competencia y Temporada...';


    const rama = (categoria && categoria.rama_activa === 'VARON') ? 'VARONES' :
                (categoria && categoria.rama_activa === 'DAMA') ? 'DAMAS' : 'Rama y Categoria';


    const categorias = (categoria && categoria.categoria_activa) ? `${categoria.categoria_activa}AÑOS` : ' No Asignada';
    const pruebas = (categoria && categoria.prueba_activa) ? `${categoria.prueba_activa}` : 'Prueba No Asignada';


    

    return (


        <Grid sx={{minHeight:'calc(100% - 63px)', width:'100%', background:'white'}}>

            <Grid container className='banner-arbitro' sx={{minHeight:{xs:'15vh', md:'150px'}, py:2, px:2}}>
                {(categoria)
                ?   <>
                    <Typography className="titulos" sx={{fontSize:{xs:17} }}>{ competencia }</Typography>
                    <Typography className="titulos" sx={{fontSize:{xs:40} }}>{ pruebas }</Typography>
                    <Typography className="titulos" sx={{fontSize:{xs:17} }}>{`${rama} - ${categorias}`}</Typography>
                    </>
                :   <Typography className="titulos" sx={{fontSize:{xs:40} }}>Sin Asignación</Typography>
                }
            </Grid>

            <Grid item xs={12} sx={{p:3, mt:3}}>
                { children }
            </Grid>

        </Grid>
    )

    
}
