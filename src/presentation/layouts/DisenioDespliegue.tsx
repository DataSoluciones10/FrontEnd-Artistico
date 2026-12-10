
import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Menu, MenuItem, Typography, alpha, useMediaQuery } from "@mui/material";
import { iconos } from "../../data/iconos-data";
import { useTema } from "../../hooks";
import { BotonAccion, LineaSeparadora } from "../components";
import { layoutStyles } from "./layoutStyles";


// ─── Types ────────────────────────────────────────────────────────────────────

interface MenuOption {
    title: string;
    icon: string;
    action?: () => void;
}

interface Props {
    children: React.ReactNode;
    titulo: string;
    subtitulo?: string | null;
    menu: MenuOption[];
    despliegue?: boolean;
}


// ─── Component ────────────────────────────────────────────────────────────────

export const DisenioDespliegue = ({ children, titulo, subtitulo=null, menu, despliegue=true }: Props) => {

    const { theme, secondary } = useTema();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const navigate = useNavigate();
    const anchorRef = useRef<HTMLSpanElement>(null);
    const [menuOpen, setMenuOpen] = useState(false);
    const handleOpen = () => setMenuOpen(true);
    const handleClose = () => setMenuOpen(false);
    const handleItem = (action?: () => void) => { handleClose(); action?.(); };
    const iconSize = isMobile ? 18 : 20;


    return (
        <Box sx={layoutStyles.root}>

            {/* ── Fila título + acción ── */}
            <Box sx={layoutStyles.headerRow}>
                <Typography sx={layoutStyles.title}>{titulo}</Typography>

                <Box sx={{ flex: 1 }} />

                {despliegue ? 
                    <>
                    <span ref={anchorRef}>
                        <BotonAccion
                            tooltip="Opciones de página"
                            icon={React.cloneElement(iconos["menu"], { sx: { fontSize: iconSize } })}
                            onClick={handleOpen}
                        />
                    </span>

                    <Menu
                        anchorEl={anchorRef.current}
                        open={menuOpen}
                        onClose={handleClose}
                        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                        transformOrigin={{ vertical: "top", horizontal: "right" }}
                        slotProps={{ paper: { elevation: 0, sx: {
                            minWidth: 200, borderRadius: "14px", mt: 0.75,
                            border: "1px solid rgba(0,0,0,0.07)",
                            boxShadow: "0 8px 30px rgba(0,0,0,0.10)",
                        }}}}
                        disableScrollLock
                    >
                        {menu.map((item) => (
                            <MenuItem key={item.title} onClick={() => handleItem(item.action)} disableRipple
                                sx={{ display:"flex", alignItems:"center", gap:1.25, px:2, py:1, borderRadius:"8px", mx:0.75, my:0.25,
                                    transition:"background 150ms ease", "&:hover": { bgcolor: alpha(secondary, 0.07) },
                                }}
                            >
                                {React.cloneElement(iconos[item.icon], { sx: { fontSize: isMobile ? 17 : 19, color: secondary } })}
                                <Typography sx={{ fontSize:"0.82rem", fontWeight:500, color:"dark.main" }}>{item.title}</Typography>
                            </MenuItem>
                        ))}
                    </Menu>
                    </>

                :   <BotonAccion tooltip="Volver" onClick={() => navigate(-1)}
                        icon={React.cloneElement(iconos["back"], { sx: { fontSize: iconSize } })}
                    />
                }
            </Box>

            {/* ── Subtítulo (opcional) ── */}
            {subtitulo && (
                <Box sx={layoutStyles.subtitleRow}>
                    {React.cloneElement(iconos["setting2"], { sx: { color: theme.palette.text.secondary, fontSize: isMobile ? 14 : 15 } })}
                    <Box sx={layoutStyles.subtitleDot} />
                    <Typography sx={layoutStyles.subtitleText}>{subtitulo}</Typography>
                </Box>
            )}

            {/* ── Separador ── */}
            <LineaSeparadora top={1.25} bottom={1.5} />

            {/* ── Contenido ── */}
            <Box sx={layoutStyles.content}>{children}</Box>
        </Box>
    );
};
