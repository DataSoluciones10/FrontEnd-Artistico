
import React from "react";
import { Box, Typography, useMediaQuery } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";
import { iconos } from "../../data/iconos-data";
import { useTema } from "../../hooks";
import { BotonAccion, LineaSeparadora } from "../components";
import { layoutStyles } from "./layoutStyles";



interface Props {
    children: React.ReactNode;
    titulo?: string;
    subtitulo?: string | null;
    handleFuncion?: (() => void) | null;
    disabled?: boolean;
    top?: number;
    scrollY?: boolean;
}


const styles: Record<string, SxProps<Theme>> = {
    content: {
        ...layoutStyles.content as object,
        alignItems: "center",
        width: "100%",
    },
};


export const DisenioConFuncion = ({ children, titulo="", subtitulo=null, handleFuncion=null, disabled=false, top=0, scrollY=false }: Props) => {

    const { theme } = useTema();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
    const iconSize = isMobile ? 18 : 20;

    return (

        <Box sx={{ ...layoutStyles.root as object, mt: top, ...(scrollY ? { overflowY: "auto" } : {}) }}>
            {/* ── Fila título + acción ── */}
            <Box sx={layoutStyles.headerRow}>
                <Typography sx={layoutStyles.title}>{titulo}</Typography>

                <Box sx={{ flex: 1 }} />

                {handleFuncion && (
                    <BotonAccion
                        tooltip="Agregar nuevo"
                        icon={React.cloneElement(iconos["plus"], { sx: { fontSize: iconSize } })}
                        onClick={handleFuncion}
                        disabled={disabled}
                    />
                )}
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
