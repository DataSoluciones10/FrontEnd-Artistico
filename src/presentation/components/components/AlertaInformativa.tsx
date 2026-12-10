
import { Box, Typography, alpha } from '@mui/material'
import { iconos } from '../../../data';
import { useTema } from '../../../hooks';


type Severity = 'info' | 'warning' | 'error' | 'success';
interface Props {
    titulo: string;
    subtitulo?: string;
    severity?: Severity;
    colorTexto?: string;
}


const ICONOS: Record<Severity, keyof typeof iconos> = {
    info:    'medio',
    success: 'bien',
    warning: 'alto',
    error:   'critico',
};


export const AlertaInformativa = ({ titulo, subtitulo, severity='info', colorTexto=undefined }: Props) => {

    const { theme, primary, secondary, warning, error } = useTema();
    const colores: Record<Severity, string> = {
        info: primary,
        success: secondary,
        warning: warning,
        error: error,
    };

    const colorTitulo = colorTexto || theme.palette.text.primary;
    const icono = ICONOS[severity];
    const color = colores[severity];


    return (
        <Box sx={{display:'flex', justifyContent:'center', alignItems:'center', width:'100%', height:'100%'}}>
            <Box sx={{ width:'100%', height:'100%', display:'flex', flexDirection:'column', textAlign:'center',
                alignItems:'center', justifyContent:'center', gap:1.5, maxWidth:{ xs:350, md:400 }, 
            }}>
                <Box sx={{ position:'relative', mb:0.5 }}>
                    {/* Anillo exterior difuso */}
                    <Box sx={{ position:'absolute', inset:-10, borderRadius:'50%', 
                        background:alpha(color, 0.07), border:`1.5px dashed ${alpha(color, 0.22)}`,
                    }} />

                    {/* Bubble principal */}
                    <Box sx={{ width:68, height:68, borderRadius:'20px', display:'flex', alignItems:'center', color:color,
                        justifyContent:'center', background:alpha(color, 0.1), border:`1.5px solid ${alpha(color, 0.2)}`,
                        '& svg': { width: 28, height: 28, strokeWidth: 1.8 },
                    }}>
                        {iconos[icono]}
                    </Box>
                </Box>

                {/* Título + Subtítulo */}
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.20 }}>
                    <Typography sx={{ fontSize:15, fontWeight:600, color:colorTitulo, lineHeight:1.1, letterSpacing:'-0.01em' }}>
                        { titulo }
                    </Typography>

                    {(subtitulo) && 
                    <Typography sx={{ fontSize:13, fontWeight:300, color:theme.palette.text.secondary, lineHeight:1.2 }}>
                        { subtitulo }
                    </Typography>
                    }
                </Box>

                {/* Línea decorativa inferior */}
                <Box sx={{ width:32, height:3, borderRadius:4, background:alpha(color, 0.25), mt:0.5  }} />
            </Box>
        </Box>
    );
};
