
import { InputBase, createTheme } from '@mui/material';
import { green, red } from '@mui/material/colors';
import { styled, alpha } from '@mui/material/styles';
import MuiAppBar from '@mui/material/AppBar';
import { getEnvVariables } from '../helpers';
import { PropsAppBar } from '../interfaces';
const { VITE_APP_TAMANIO_DRAWER: drawer, VITE_APP_HEADER } = getEnvVariables();
const drawerWidth = +drawer;
const header = Number(VITE_APP_HEADER ?? 4);

// Negro estilo Apple: base casi negra + capa elevada (#1C1C1E)
const oscuro = '#0B0B0D';
const oscuroElevado = '#1C1C1E';

declare module '@mui/material/styles' {
    interface Palette {
        dark: { main: string; light: string; };
    }
    interface PaletteOptions {
        dark?: { main?: string; light?: string; };
    }
}





export const originalTheme = createTheme({
    palette: {
        primary: {
            main: '#6D28D9',
        },
        secondary: {
            main: '#C39BD3',
        },
        error: {
            main: red.A400
        },
        success: {
            main: green[600]
        },
        text: {
            secondary: '#788193',
        },
        dark: {
            main: oscuro,
            light: oscuroElevado,
        },
    },


    components: {
        MuiTypography: {
            styleOverrides: {
                h1: {
                    fontSize: 25,
                    fontWeight: "bold",  
                    fontFamily: 'arial',
                    color: 'black'               
                },
                h2: {
                    fontSize: 18,
                    fontWeight: 'bold',
                    fontFamily: 'arial',
                },
                h3: {
                    fontSize: 15,
                    fontWeight: 'bold',
                    fontFamily: 'arial',
                },
                h4: {
                    fontSize: 22,
                    fontWeight: 'bold',
                    fontFamily: 'arial',
                },
                h5: {
                    fontSize: 16,
                    fontFamily: 'arial',
                    color: 'white',
                },

                
                body2: {
                    fontSize: 15,
                    fontFamily: 'arial'
                },
            }
        },

        MuiDrawer: {
            styleOverrides: {
                paper: {
                    width: drawerWidth,
                    boxSizing: 'border-box',
                    backgroundColor: oscuro,
                    backgroundImage: `linear-gradient(180deg, ${oscuroElevado} 0%, ${oscuro} 45%, #000 100%)`,
                },
            }
        },

        MuiTableCell: {
            styleOverrides: {
                root: {
                    color: '#0000000',
                    padding: '5px',
                    textAlign: 'center',
                    border: '1px solid #EEEEEE',
                    fontFamily: 'arial',
                }
            }
        },

        MuiTableRow: {
            styleOverrides: {
                root: {
                    "&:nth-of-type(odd)":{
                        backgroundColor: '#CACACA'
                    },
                    '&:last-child th': {
                        backgroundColor: '#C39bd3',
                        fontSize: '15px',
                        fontWeight: 'bold',
                        color: '#fff',
                        padding: '10px',
                    }
                }
            }
        },

        MuiSpeedDial: {
            styleOverrides: {
                root: {
                    width: 60,
                    height: 60,
                },
                fab: {
                    width: 45,
                    height: 45,
                },
            },
        },

    },
})





export const Main = styled('main', { shouldForwardProp: (prop) => prop !== 'open' })<{
    open?: boolean;
    }>(({ theme, open }) => ({
        flexGrow: 1,
        transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.leavingScreen,
        }),
        marginLeft: 0,
        backgroundColor: '#EEEEEE',
        marginTop: `${header}rem`,
        minHeight: `calc(100dvh - ${header}rem)`,
        height: `calc(100dvh - ${header}rem)`,
        overflowX: 'hidden',
        overflowY: 'auto',
    ...(open && {
            transition: theme.transitions.create('margin', {
            easing: theme.transitions.easing.easeOut,
            duration: theme.transitions.duration.enteringScreen,
        }),
        marginLeft: `${drawerWidth}px`,
    }),
}));




export const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
    justifyContent: 'flex-end',
}));




export const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
    })(({ theme, open }: PropsAppBar) => ({
    transition: theme.transitions.create(['margin', 'width'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        width: `calc(100% - ${drawerWidth}px)`,
        height: `${header}rem`,
        marginLeft: `${drawerWidth}px`,
        transition: theme.transitions.create(['margin', 'width'], {
        easing: theme.transitions.easing.easeOut,
        duration: theme.transitions.duration.enteringScreen,
        }),
    }),
    height: `${header}rem`,
}));





export const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: alpha(theme.palette.common.white, 0.15),
    '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
    },
    marginLeft: 0,
    width: '100%',
    [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
    },
}));




export const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
}));




export const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
      padding: theme.spacing(1, 1, 1, 0),
      // vertical padding + font size from searchIcon
      paddingLeft: `calc(1em + ${theme.spacing(4)})`,
      transition: theme.transitions.create('width'),
      width: '100%',
      [theme.breakpoints.up('sm')]: {
        width: '12ch',
        '&:focus': {
          width: '20ch',
        },
      },
    },
}));



// export const StyledBreadcrumb = styled(Chip)(({ theme }) => {
//     const backgroundColor =
//       theme.palette.mode === 'light'
//         ? theme.palette.grey[100]
//         : theme.palette.grey[800];
//     return {
//       backgroundColor,
//       height: theme.spacing(3),
//       color: theme.palette.text.primary,
//       fontWeight: theme.typography.fontWeightRegular,
//       cursor: 'pointer',
//       marginBottom:'10px',
//       marginTop:'5px',
//       '&:hover, &:focus': {
//         backgroundColor: emphasize(backgroundColor, 0.06),
//       },
//       '&:active': {
//         boxShadow: theme.shadows[1],
//         backgroundColor: emphasize(backgroundColor, 0.12),
//       },
//     };
// }) as typeof Chip; 



export const VisuallyHiddenInput = styled('input')({
    clip: 'rect(0 0 0 0)',
    clipPath: 'inset(50%)',
    height: 1,
    overflow: 'hidden',
    position: 'absolute',
    bottom: 0,
    left: 0,
    whiteSpace: 'nowrap',
    width: 1,
});