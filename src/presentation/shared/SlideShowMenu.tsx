
import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Drawer, List, ListItemButton, ListItemIcon, ListItemText, Collapse, Typography, Avatar, useMediaQuery, Box, alpha } from '@mui/material';
import { iconos } from '../../data';
import { useAuthStore, useSidebarStore } from '../../store';
import { getEnvVariables } from '../../helpers';
import { BotonSidebar } from '../components';
import { useTema } from '../../hooks';

const { VITE_APP_API_URL: url } = getEnvVariables();


// ─── TOKENS DE LA BARRA LATERAL (oscuro estilo Apple) ────────────────────────
const BORDE = 'rgba(255,255,255,0.06)';
const TXT_INACTIVO = 'rgba(235,235,245,0.6)';
const TXT_ACTIVO = '#FFFFFF';
const TXT_TENUE = 'rgba(235,235,245,0.3)';
const HOVER = 'rgba(255,255,255,0.05)';
const TRANSICION = 'all 200ms ease';

const scrollFinoOscuro = {
    scrollbarWidth: 'thin',
    scrollbarColor: 'rgba(255,255,255,0.15) transparent',
    '&::-webkit-scrollbar': { width: 5 },
    '&::-webkit-scrollbar-track': { background: 'transparent' },
    '&::-webkit-scrollbar-thumb': { backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 10 },
    '&::-webkit-scrollbar-thumb:hover': { backgroundColor: 'rgba(255,255,255,0.3)' },
} as const;


interface SubMenuItem { subtitle: string; ruta: string; icon?: string }
interface MenuItem {
    text: string;
    icon: string;
    ruta?: string;
    submenus?: SubMenuItem[];
}



export const SlideShowMenu = () => {

    const { primary, pClaro, secondary, error } = useTema();
    const navigate = useNavigate();
    const { pathname } = useLocation();
    const matches = useMediaQuery('(max-width: 600px)');
    const usuario = useAuthStore(state => state.usuario);
    const menuData = useAuthStore(state => state.menuData) as MenuItem[] | undefined;
    const startLogout = useAuthStore(state => state.startLogout);
    const isSidebarOpen = useSidebarStore(state => state.isSidebarOpen);
    const sidebarCerrado = useSidebarStore(state => state.sidebarCerrado);

    const [grupoAbierto, setGrupoAbierto] = useState<string | null>(null);
    const rutaActiva = useMemo(() => pathname.replace(/^\/admin\/?/, ''), [pathname]);

    const esItemActivo = (item: MenuItem) => (item.submenus?.length)
        ? item.submenus.some(s => s.ruta === rutaActiva)
        : (item.ruta ?? '') === rutaActiva;


    const iniciales = (usuario?.nombre ?? '').split(' ').filter(Boolean).slice(0, 2).map((p: string) => p[0]?.toUpperCase()).join('');


    useEffect(() => {
        if (matches) { sidebarCerrado() }
    }, [matches]);


    // Despliega automáticamente el grupo que contiene la ruta actual
    useEffect(() => {
        const grupo = menuData?.find(i => i.submenus?.some(s => s.ruta === rutaActiva));
        if (grupo) setGrupoAbierto(grupo.text);
    }, [rutaActiva, menuData]);



    const handleClick = (item: MenuItem) => {
        if (item.submenus?.length) {
            setGrupoAbierto(prev => prev === item.text ? null : item.text);
        } else if (item.ruta !== undefined) {
            navigate(`/admin/${item.ruta}`);
            setGrupoAbierto(null);
        }
    };


    const handleSubMenu = (ruta: string) => navigate(`/admin/${ruta}`);

    return (
        <Drawer variant="persistent" anchor="left" open={isSidebarOpen} sx={{ flexShrink: 0,
            '& .MuiDrawer-paper': { boxSizing: 'border-box', borderRight: `1px solid ${BORDE}` },
        }}>

            {/* ─── CABECERA / PERFIL ─────────────────────────────────────── */}
            <Box sx={{ pt: 3.5, pb: 2.5, px: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', borderBottom: `1px solid ${BORDE}` }}>
                <Avatar src={usuario?.img ? `${url}/uploads/usuarios/${usuario.img}` : undefined}
                    sx={{ width: 90, height: 90, border: `2px solid ${alpha(pClaro, 0.8)}`, bgcolor: alpha(primary, 0.25),
                        boxShadow: `0 0 0 5px ${alpha(primary, 0.12)}, 0 10px 30px ${alpha(primary, 0.25)}`,
                        fontSize: 28, fontWeight: 600, color: '#fff',
                }}>
                    {iniciales}
                </Avatar>

                <Typography sx={{ mt: 2, fontSize: 15, fontWeight: 600, letterSpacing: '-0.01em', color: TXT_ACTIVO, overflow: 'hidden',
                    textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '85%', textAlign: 'center', lineHeight: 1.1,
                }}>
                    {usuario?.nombre}
                </Typography>

                <Typography sx={{ mt: 0.5, fontSize: 12, color: TXT_TENUE, fontWeight: 500 }}>
                    {usuario?.rol?.name}
                </Typography>
            </Box>


            {/* ─── NAVEGACIÓN ────────────────────────────────────────────── */}
            <List sx={{ ...scrollFinoOscuro, px: 1.25, pt: 1.3, pb: 0, flex: 1, overflowY: 'auto', overflowX: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {menuData?.map((item) => {
                    const activo = esItemActivo(item);
                    const abierto = grupoAbierto === item.text;
                    const resaltado = activo || abierto;

                    return (
                    <Box key={item.text} sx={{ mb: 0.25 }}>

                        <ListItemButton onClick={() => handleClick(item)}
                            sx={{ position: 'relative', borderRadius: 2.5, py: 0.85, pl: 1.5, pr: 1.25, transition: TRANSICION,
                                backgroundColor: activo ? alpha(primary, 0.22) : 'transparent',
                                '&:hover': { backgroundColor: activo ? alpha(primary, 0.28) : HOVER },
                                '&::before': { content: '""', position: 'absolute', left: 0, top: '50%', width: 3,
                                    height: activo ? 18 : 0, borderRadius: '0 3px 3px 0', backgroundColor: pClaro,
                                    transform: 'translateY(-50%)', transition: TRANSICION,
                                },
                            }}>
                            <ListItemIcon sx={{ minWidth: 32, transition: TRANSICION, color: resaltado ? pClaro : TXT_INACTIVO }}>
                                {iconos[item.icon] && React.cloneElement(iconos[item.icon], { sx: { fontSize: 19 } })}
                            </ListItemIcon>

                            <ListItemText disableTypography primary={
                                <Typography sx={{ fontSize: 13.5, transition: TRANSICION,
                                    fontWeight: resaltado ? 600 : 500, color: resaltado ? TXT_ACTIVO : TXT_INACTIVO,
                                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                                }}>
                                    {item.text}
                                </Typography>
                            }/>

                            {!!item.submenus?.length && (
                                <Box sx={{ display: 'flex', ml: 0.5, transition: 'transform 250ms ease',
                                    transform: abierto ? 'rotate(90deg)' : 'rotate(0deg)', color: resaltado ? pClaro : TXT_TENUE,
                                }}>
                                    {React.cloneElement(iconos['derecha'], { sx: { fontSize: 18 } })}
                                </Box>
                            )}
                        </ListItemButton>


                        {!!item.submenus?.length && (
                        <Collapse in={abierto} timeout={250} unmountOnExit>
                            <Box sx={{ position: 'relative', ml: 3.1, pl: 1.75, py: 0.5,
                                '&::before': { content: '""', position: 'absolute', left: 0, top: 6, bottom: 6, width: '1px', bgcolor: 'rgba(255,255,255,0.1)' },
                            }}>
                                <List component="div" disablePadding>
                                    {item.submenus.map((submenu) => {
                                        const subActivo = rutaActiva === submenu.ruta;

                                        return (
                                        <ListItemButton key={submenu.subtitle} onClick={() => handleSubMenu(submenu.ruta)}
                                            sx={{ position: 'relative', py: 0.65, px: 1.5, mb: 0.25, borderRadius: 2, transition: TRANSICION,
                                                backgroundColor: subActivo ? alpha(secondary, 0.14) : 'transparent',
                                                '&:hover': { backgroundColor: subActivo ? alpha(secondary, 0.18) : HOVER },
                                                // punto sobre el riel que marca el submenú activo
                                                '&::before': { content: '""', position: 'absolute', left: -9.5, top: '50%',
                                                    width: 6, height: 6, borderRadius: '50%',
                                                    transform: `translateY(-50%) scale(${subActivo ? 1 : 0})`,
                                                    backgroundColor: secondary, transition: TRANSICION,
                                                    boxShadow: `0 0 0 3px ${alpha(secondary, 0.18)}`,
                                                },
                                            }}
                                        >
                                            <ListItemText disableTypography primary={
                                                <Typography sx={{ fontSize: 12.8, transition: TRANSICION,
                                                    fontWeight: subActivo ? 600 : 400,
                                                    color: subActivo ? secondary : TXT_INACTIVO,
                                                }}>
                                                    {submenu.subtitle}
                                                </Typography>
                                            }/>
                                        </ListItemButton>
                                        );
                                    })}
                                </List>
                            </Box>
                        </Collapse>
                        )}
                    </Box>
                    );
                })}

                {/* ─── CERRAR SESIÓN: al final del menú ─── */}
                <Box sx={{ mt: 'auto', mx: -1.25, px: 1.25, pt: 1.25, pb: 1.75, borderTop: `1px solid ${BORDE}` }}>
                    <BotonSidebar titulo="Cerrar sesión" subtitulo="Salir de tu cuenta" color={error} onClick={startLogout} />
                </Box>
            </List>
        </Drawer>
    );
}
