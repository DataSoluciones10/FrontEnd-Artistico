
import { Toolbar, IconButton, Tooltip, Box, Button } from '@mui/material';
import { AppBar } from '../../theme';
import { useAuthStore, useSidebarStore } from '../../store';
import { iconos } from '../../data';
import { ModalTerminosCondiciones } from './ModalTerminosCondiciones';
// import { ModalTerminosCondiciones } from './ModalTerminosCondiciones';






export const NavBarScreen = () => {
    
    const isSidebarOpen = useSidebarStore( state => state.isSidebarOpen );
    const toggleSidebarOpen = useSidebarStore( state => state.toggleSidebar );
    const startLogout = useAuthStore(state => state.startLogout);


    // const { settings } = useSettingData();
    // const [anchorElUser, setAnchorElUser] = useState(null);
    // const handleCloseUserMenu = () => {
    //     setAnchorElUser(null);
    // };
    // const handleOpenUserMenu = (event: any) => {
    //     setAnchorElUser(event.currentTarget);
    // };


    const handleDrawerOpen = () => {
        toggleSidebarOpen();
    };

    
    
    const handleLogout = () => {
        startLogout();
    }




    return (
        <AppBar position="fixed" open={isSidebarOpen} theme={undefined}>
            <Toolbar>

                <ModalTerminosCondiciones />

                <IconButton color="inherit" sx={{ mr:2, color:"#ffffff" }} onClick={ handleDrawerOpen }>
                    {(isSidebarOpen)
                    ?   iconos['fechaesconder']
                    :   iconos['principal']
                    }
                </IconButton>

                {/* <Typography variant='h5' mr={2}>Mega</Typography> */}

                {/* <Search>
                    <SearchIconWrapper>
                        {React.cloneElement(iconos['buscar'], {sx:{color:"#C4C4C4"} })}
                    </SearchIconWrapper>
                    <StyledInputBase
                        placeholder="Buscar..."
                        inputProps={{'aria-label': 'search'}}
                        sx={{color:"#ffffff"}}
                    />
                </Search> */}

                <Box sx={{ flexGrow: 1 }} />

                {/* <Box sx={{ mr:1, display: { xs:'none', md:'flex' } }}>
                    <IconButton size="large" color="inherit">
                        <Badge badgeContent={4} color="error">
                            { iconos['notificacion'] }
                        </Badge>
                    </IconButton>
                </Box> */}

                <Box>

                    <Tooltip title="Cerrar Sección">
                        <Button color='secondary' variant="contained" onClick={ handleLogout } 
                            sx={{color:'white', fontWeight:'bold'}} startIcon={iconos['salir']}
                        > Salir
                        </Button>
                    </Tooltip>


                    {/* <Tooltip title="Configuracion de Usuario">
                        <IconButton onClick={ handleOpenUserMenu } >
                            {React.cloneElement(iconos['setting'], {sx:{fontSize:30, color:`white`} })}
                        </IconButton>
                    </Tooltip>
                    <Menu
                        sx={{ mt:'47px', width:'300px' }}
                        anchorEl={anchorElUser}
                        anchorOrigin={{vertical:'top', horizontal:'right'}}
                        // keepMounted
                        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                        open={Boolean(anchorElUser)}
                        onClose={ handleCloseUserMenu }
                    >
                    {settings.map( (setting) => (
                        <MenuItem key={ setting.title } onClick={ setting?.action } >
                            { setting.icon }
                            <Typography variant='body2' ml={1}>{ setting.title }</Typography>
                        </MenuItem>
                    ))}
                    </Menu> */}
                </Box>
            
            </Toolbar>
        </AppBar>
    )
}
