
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { Box, Button, Grid, Menu, MenuItem, Tooltip, Typography } from "@mui/material"
import { iconos } from '../../data/iconos-data';
import { LineaSeparadora } from "../components";







export const DisenioDespliegue = ({ children, titulo, subtitulo=null, menu, disabled=true, url=-1 }: any) => {


    const navigate = useNavigate();
    const [anchorElUser, setAnchorElUser] = useState(null);



    const handleOpenUserMenu = (event: any) => {
        setAnchorElUser(event.currentTarget);
    };



    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };





    return (


        <Grid sx={{height:'calc(100% - 67px)', width:'100%', background:'white', p:4, mt:0.5}}>
            <Grid item xs={12} sx={{display:'flex', alignItems:'center', mb:2, height:'5%'}}>
                <Typography variant='h4'>{ titulo }</Typography>
                <Box flex={ 1 } />

                {
                (disabled)
                ?   <Box ml={2}>
                        <Tooltip title="Opciones de Pagina">
                            <Button variant="contained" onClick={handleOpenUserMenu} color='secondary'
                                sx={{ color: '#fff', ':hover': { opacity: 0.5 }, py:1 }}>
                                { iconos['menu'] }
                            </Button>
                        </Tooltip>
                        <Menu
                            sx={{ mt:'47px', width:'300px' }}
                            anchorEl={anchorElUser}
                            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
                            transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                            open={Boolean(anchorElUser)}
                            onClose={ handleCloseUserMenu }
                        >
                        {menu.map( (m:any) => (
                            <MenuItem key={ m.title } onClick={ m?.action } >
                                { m.icon }
                                <Typography variant='body2' ml={1}>{ m.title }</Typography>
                            </MenuItem>
                        ))}
                        </Menu>
                    </Box>
                :   <Button variant="contained" color='secondary'
                        sx={{ color: '#fff', ':hover': { opacity: 0.5 }, py:1 }} onClick={ () => navigate(url) }>
                        { iconos['back'] } 
                    </Button>
                }
            </Grid>

            
            {
            (subtitulo) &&
            <Grid container sx={{mb:2}}>
                <Grid item xs={ 12 } sx={{display:'flex', alignItems:'center', justifyContent:'start', color:'#8B8B8B'}}>
                    { iconos['setting'] } 
                    <Typography variant='h5' sx={{color:'#8B8B8B'}} ml={0.5}>{ subtitulo }</Typography>
                </Grid>

                <LineaSeparadora />
            </Grid>
            }



            <Grid item xs={12} sx={{height:'79%'}}>
                { children }
            </Grid>

        </Grid>
    )

    
}
