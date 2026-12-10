
import React from "react";
import { Box, Typography, useMediaQuery } from "@mui/material";
import { iconos } from "../../data";
import { useTema } from "../../hooks";
import { LineaSeparadora } from "../components";
import { layoutStyles } from "./layoutStyles";


interface Props {
    children: React.ReactNode;
    titulo: string;
    subtitulo?: string | null;
}


// ─── Component ────────────────────────────────────────────────────────────────
export const DisenioSinBotones = ({ children, titulo, subtitulo = null }: Props) => {

    const { theme } = useTema();
    const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

    return (
        <Box sx={layoutStyles.root}>
            {/* ── Título centrado ── */}
            <Box sx={{ ...layoutStyles.headerRow as object, justifyContent: "center" }}>
                <Typography sx={{ ...layoutStyles.title as object, textAlign: "center" }}>
                    {titulo}
                </Typography>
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
            <Box sx={layoutStyles.content}> {children} </Box>
        </Box>
    );
};
