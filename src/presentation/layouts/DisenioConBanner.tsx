
import { alpha, Box, Typography } from '@mui/material';
import records from '../../assets/empresa/records.webp';
import { getEnvVariables } from "../../helpers";
import { useTema } from '../../hooks';
import { animEntrada, bajar } from '../../theme';
const stiky = Number(getEnvVariables().VITE_APP_HEADER_STIKY ?? 140);




export const DisenioConBanner = ({ children, categoria=null, fija=false }: any) => {

    const { theme, primary, dark } = useTema();
    const blanco = theme.palette.common.white;
    const tipoPatin = categoria?.titulo ?? null;

    const rama = !categoria ? null
        : categoria.rama_activa === 'VARON' ? 'VARONES'
        : categoria.rama_activa === 'DAMA' ? 'DAMAS'
        : null;

    const categoriaLabel = !categoria?.categoria_activa ? null
        : isNaN(categoria.categoria_activa)
            ? categoria.categoria_activa.toUpperCase()
            : `${categoria.categoria_activa} AÑOS`;

    const ramaCategoria = [rama, categoriaLabel].filter(Boolean).join(' · ');

    const prueba = categoria?.prueba_activa ?? null;
    const competencia = categoria?.competencia?.nombre ?? null;
    const temporada = categoria?.temporada?.nombre ?? null;

    // Rayita que se desvanece a los lados de la línea de rama/categoría (solo sm+)
    const rayaSx = (hacia:string) => ({ display:{ xs:'none', sm:'block' }, width:{ sm:32, md:80 }, height:'1px', flexShrink:0,
        background:`linear-gradient(${hacia}, transparent, ${alpha(primary, 0.7)})`,
    });


    return (

        <Box sx={{ display:'flex', flexDirection:'column', width:'100%', height:'100%',
            minHeight:0, overflowX:'hidden', background:'white', overflowY:'hidden'
        }}>

            {/* ── BANNER: logo · info centrada ── */}
            <Box sx={{
                position:'sticky', top:0, zIndex:500, flexShrink:0, width:'100%', boxSizing:'border-box', overflow:'hidden',
                height:{ xs:'auto', sm:`${stiky}px` },
                display:'grid', alignItems:'center',
                gridTemplateColumns:{ xs:'auto minmax(0,1fr) auto', sm:'1fr minmax(0,3fr) 1fr' },
                columnGap:{ xs:1, sm:0 }, pl:{ xs:0.75, sm:2.5, md:3.5 }, pr:{ xs:1.5, sm:2.5, md:3.5 }, py:{ xs:1.125, sm:0 },
                borderBottom:`2px solid ${primary}`,
                background:`radial-gradient(50% 130% at 50% 0%, ${alpha(primary, 0.16)}, transparent 70%), ${dark}`,
            }}>

                <Box component="img" src={records} alt="Records Sport"
                    sx={{ justifySelf:'start', display:'block', 
                    height:{xs:47, sm:90, md:113}, width:'auto' }}
                />

                {/* Info centrada, con divisores que se desvanecen (sm+). Se anima al cambiar de prueba */}
                <Box key={prueba} sx={{ alignSelf:'stretch', minWidth:0, display:'flex', flexDirection:'column', alignItems:'center',
                    justifyContent:'center', gap:{ xs:0.25, sm:0.5 }, px:{ sm:2, md:3 },
                    border:'0 solid', borderWidth:{ xs:0, sm:'0 1px' },
                    borderImage:`linear-gradient(180deg, transparent, ${alpha(blanco, 0.16)}, transparent) 1`,
                    animation:animEntrada(bajar),
                }}>
                    {(categoria) 
                    ?   <>
                        {(competencia || temporada) && (
                            // Nombre (se corta con "…") + temporada fija a la derecha, nunca partida
                            <Box title={[competencia, temporada].filter(Boolean).join(' · ')}
                                sx={{ maxWidth:'100%', display:'flex', alignItems:'center', gap:{ xs:0.75, sm:1.25 },
                                fontSize:{xs:8, sm:10, md:11}, color:alpha(blanco, 0.5), lineHeight:1.2, textTransform:'uppercase',
                                letterSpacing:{xs:'0.5px', sm:'2px', md:'3px'},
                            }}>
                                {(competencia) && 
                                <Typography sx={{ minWidth:0, font:'inherit', letterSpacing:'inherit', textAlign:'center',
                                    overflow:'hidden', display:'-webkit-box', WebkitBoxOrient:'vertical',
                                    WebkitLineClamp:{xs:2, sm:1}, wordBreak:'break-word',
                                }}>
                                    { competencia }
                                </Typography>
                                }

                                {(competencia && temporada) && 
                                    <Box sx={{ width:'1px', height:{ xs:8, sm:10 }, flexShrink:0, bgcolor:alpha(blanco, 0.25) }} />
                                }

                                {(temporada) && 
                                <Typography noWrap sx={{ flexShrink:0, font:'inherit', letterSpacing:'inherit', color:alpha(blanco, 0.7) }}>
                                    { temporada }
                                </Typography>
                                }
                            </Box>
                        )}

                        {(prueba) && 
                            <Typography sx={{ maxWidth:'100%', fontSize:{ xs:16, sm:24, md:34 }, fontWeight:600, color:blanco,
                                lineHeight:1.05, textTransform:'uppercase', letterSpacing:{xs:'0.5px', sm:'1.5px', md:'2px'}, textAlign:'center',
                                overflow:'hidden', display:'-webkit-box', WebkitBoxOrient:'vertical',
                                WebkitLineClamp:{ xs:2, sm:1 },
                            }}>
                                { prueba }
                            </Typography>
                        }

                        {(ramaCategoria || tipoPatin) &&
                            <Box sx={{ maxWidth:'100%', display:'flex', alignItems:'center', gap:{xs:0.875, sm:1.5, md:2} }}>
                                <Box sx={rayaSx('90deg')} />

                                {(ramaCategoria) && 
                                <Typography noWrap sx={{ flexShrink:0, fontSize:{xs:10, sm:12, md:14}, fontWeight:600,
                                    color:primary, lineHeight:1.2, textTransform:'uppercase',
                                    letterSpacing:{xs:'0.5px', sm:'1.5px', md:'2px'},
                                }}>
                                    { ramaCategoria }
                                </Typography>
                                }

                                {(ramaCategoria && tipoPatin) && 
                                    <Box sx={{ width:'1px', height:{xs:9, sm:12}, flexShrink:0, bgcolor:alpha(blanco, 0.25) }} />
                                }

                                {(tipoPatin) && 
                                    <Typography noWrap sx={{ minWidth:0, fontSize:{ xs:9, sm:10.5, md:12 }, fontWeight:400,
                                        color:alpha(blanco, 0.55), lineHeight:1.2, textTransform:'uppercase',
                                        letterSpacing:{ xs:'0.5px', sm:'1.5px', md:'2px' },
                                    }}>
                                        { tipoPatin }
                                    </Typography>
                                }

                                <Box sx={rayaSx('270deg')} />
                            </Box>
                        }
                        </>
                    
                    :   <Box sx={{ display:'flex', flexDirection:'column', alignItems:'center', px:1.5, textAlign:'center' }}>
                            <Typography sx={{ fontSize:{xs:12, sm:17, md:20}, fontWeight:600, color:alpha(blanco, 0.55), lineHeight:1.1 }}>
                                No tienes una competencia asignada, pídele al organizador que te asigne.
                            </Typography>
                        </Box>
                    }
                </Box>

                {/* Columna derecha vacía: mantiene la info centrada (en SARA va el indicador "en vivo") */}
                <Box />

            </Box>


            <Box sx={{ flex:1, display:'flex', flexDirection:'column', minHeight:0, overflowY: fija ? 'hidden' : 'auto' }}>
                {children}
            </Box>

        </Box>
    )
}
