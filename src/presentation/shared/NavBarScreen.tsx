
import { Toolbar, IconButton, Tooltip, Box, Button } from '@mui/material';
import { AppBar } from '../../theme';
import { useAuthStore, useSidebarStore } from '../../store';
import { iconos } from '../../data';
// import { ModalTerminosCondiciones } from './ModalTerminosCondiciones';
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

                {/* <ModalTerminosCondiciones /> */}

                <IconButton color="inherit" sx={{ mr:2, color:"#ffffff" }} onClick={ handleDrawerOpen }>
                    {(isSidebarOpen)
                    ?   iconos['fechaesconder']
                    :   iconos['principal']
                    }
                </IconButton>

                <Box sx={{ flexGrow: 1 }} />

                <Box>

                    <Tooltip title="Cerrar Sección">
                        <Button color='secondary' variant="contained" onClick={ handleLogout } 
                            sx={{color:'white', fontWeight:'bold'}} startIcon={iconos['salir']}
                        > Salir
                        </Button>
                    </Tooltip>

                </Box>
            </Toolbar>
        </AppBar>
    )
}
