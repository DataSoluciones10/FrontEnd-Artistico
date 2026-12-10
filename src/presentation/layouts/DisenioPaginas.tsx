
import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, useMediaQuery } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { iconos } from "../../data/iconos-data";
import { useTema } from "../../hooks";
import { BotonAccion, LineaSeparadora } from "../components";
import { layoutStyles } from "./layoutStyles";



interface Props {
    children: React.ReactNode;
    titulo: string;
    subtitulo?: string | null;
    add?: boolean;
    url: string | number;
    disabled?: boolean;
}


const styles: Record<string, SxProps<Theme>> = {
    content: {
        ...layoutStyles.content as object,
        alignItems: "center",
        width: "100%",
    },
};


export const DisenioPaginas = ({ children, titulo, subtitulo=null, add=true, url, disabled=false }: Props) => {

    const navigate = useNavigate();
    const { theme } = useTema();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    const handleGoRoute = () => {
        if (typeof url === "number") {
            navigate(url * -1);
        } else {
            navigate(`/admin/${url}`);
        }
    };

    const iconSize = isMobile ? 18 : 20;

    return (
        <Box sx={layoutStyles.root}>

            {/* ── Fila título + acción ── */}
            <Box sx={layoutStyles.headerRow}>
                <Typography sx={layoutStyles.title}>{titulo}</Typography>

                <Box sx={{ flex: 1 }} />

                <BotonAccion
                    tooltip={add ? "Agregar nuevo" : "Volver"}
                    icon={React.cloneElement(iconos[add ? "plus" : "back"], { sx: { fontSize: iconSize } })}
                    onClick={handleGoRoute}
                    disabled={disabled}
                />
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
            <Box sx={styles.content}>
                {children}
            </Box>

        </Box>
    );
};
