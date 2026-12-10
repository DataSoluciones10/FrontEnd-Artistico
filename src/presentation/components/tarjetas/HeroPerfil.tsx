

import React, { useRef, useState } from 'react';
import { Avatar, Box, Card, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { iconos } from '../../../data';
import { useTema } from '../../../hooks';
import { useModalStore } from '../../../store';
import { BotonNavBar } from '../botones/BotonNavBar';
import { BackdropScreen } from '../components/BackdropScreen';
import { ModalFormularioDos } from '../components/ModalFormularioDos';
import { ImagenRecortarRotar } from '../images/ImagenRecortarRotar';


interface HeroPerfilProps {
    nombre: string;
    rolNombre?: string;
    correo?: string;
    avatarUrl?: string;
    onFotoChange?: (img: File) => Promise<boolean>;
}


// Cabecera del perfil (copia de SARA-PATIN): clic en el avatar → recortar → subir
export const HeroPerfil = ({ nombre, rolNombre, correo, avatarUrl, onFotoChange }: HeroPerfilProps) => {

    const { primary, secondary } = useTema();
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [subiendo, setSubiendo] = useState(false);
    const [hoverAvatar, setHoverAvatar] = useState(false);
    const [tempImage, setTempImage] = useState<string | null>(null);
    const modalFormDosToggle = useModalStore(state => state.modalFormDosToggle);
    const inicial = nombre?.charAt(0)?.toUpperCase() ?? '?';
    const resaltado = hoverAvatar && !!onFotoChange;


    const handleFotoClick = () => { if (onFotoChange) fileInputRef.current?.click(); };


    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file || !onFotoChange) return;
        setTempImage(URL.createObjectURL(file));
        modalFormDosToggle(true);
    };


    const cerrarModal = () => {
        if (tempImage) URL.revokeObjectURL(tempImage);
        setTempImage(null);
        modalFormDosToggle(false);
    };


    const handleSaveCropped = async (file: File) => {
        if (!onFotoChange) return;
        cerrarModal();
        setSubiendo(true);
        await onFotoChange(file);
        setSubiendo(false);
    };


    return (
        <>
        <Card elevation={0} sx={{ borderRadius: '24px', overflow: 'hidden' }}>
            <Box sx={{ position: 'relative', overflow: 'hidden', color: 'white',
                background: `linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0.35) 100%), ${primary}`,
            }}>

                <Box sx={{ position: 'absolute', bottom: -80, left: -70, width: 300, height: 300, borderRadius: '50%',
                    pointerEvents: 'none', background: 'radial-gradient(circle, rgba(0,0,0,0.14) 0%, transparent 62%)',
                }} />
                <Box sx={{ position: 'absolute', inset: 0, pointerEvents: 'none', backgroundSize: '28px 28px',
                    backgroundImage: `
                        linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)
                    `,
                    maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 100%)',
                }} />

                {/* ── Botón volver ─────────────────────────────────────────────── */}
                <Box sx={{ position: 'absolute', top: { xs: 12, sm: 16 }, right: { xs: 12, sm: 16 }, zIndex: 4 }}>
                    <BotonNavBar tooltip="Volver" onClick={() => navigate(-1)}
                        icon={React.cloneElement(iconos['back'], { sx: { fontSize: 18 } })}
                    />
                </Box>

                {/* ══ CUERPO ════════════════════════════════════════════════════ */}
                <Box sx={{ position: 'relative', zIndex: 2, display: 'flex', alignItems: 'center',
                    flexDirection: { xs: 'column', sm: 'row' }, gap: { xs: 1.8, sm: 2.8, md: 3.5 },
                    px: { xs: 2.5, sm: 3.5, md: 4.5 }, py: { xs: 2.5, sm: 3 },
                }}>

                    {/* ── Avatar ──────────────────────────────────────────────── */}
                    <Box onMouseEnter={() => setHoverAvatar(true)} onMouseLeave={() => setHoverAvatar(false)}
                        onClick={handleFotoClick} sx={{ position: 'relative', cursor: onFotoChange ? 'pointer' : 'default', flexShrink: 0 }}
                    >
                        <Box sx={{ position: 'absolute', inset: '-4px', borderRadius: '50%', transition: 'all 220ms ease',
                            background: resaltado ? 'rgba(255,255,255,0.88)' : 'rgba(255,255,255,0.44)',
                            filter: resaltado ? 'drop-shadow(0 0 8px rgba(255,255,255,0.38))' : 'none',
                        }} />
                        <Box sx={{ position: 'absolute', inset: '-1px', borderRadius: '50%', background: primary }} />

                        <Avatar src={avatarUrl}
                            sx={{ width: { xs: 85, sm: 93, md: 110 }, height: { xs: 85, sm: 93, md: 110 }, fontWeight: 700,
                                position: 'relative', fontSize: { xs: '1.9rem', sm: '2.1rem', md: '2.3rem' },
                                bgcolor: 'rgba(0,0,0,0.38)', color: 'white', transition: 'filter 220ms ease',
                                filter: resaltado ? 'brightness(0.65)' : 'none',
                            }}
                        >
                            {inicial}
                        </Avatar>

                        {/* Overlay "CAMBIAR" */}
                        {onFotoChange && (
                            <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', zIndex: 3, display: 'flex',
                                flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 0.4,
                                opacity: hoverAvatar ? 1 : 0, transition: 'opacity 220ms ease', pointerEvents: 'none',
                                background: 'rgba(0,0,0,0.24)',
                            }}>
                                {React.cloneElement(iconos['subirimg'], { sx: { fontSize: 18, color: '#fff' } })}
                                <Typography sx={{ fontSize: '0.5rem', color: '#fff', fontWeight: 800, letterSpacing: '0.14em' }}>
                                    CAMBIAR
                                </Typography>
                            </Box>
                        )}

                        {onFotoChange && (
                            <input ref={fileInputRef} type="file" accept="image/png, image/jpeg, image/gif"
                                style={{ display: 'none' }} onChange={handleFileChange} />
                        )}
                    </Box>

                    {/* ── Info ─────────────────────────────────────────────────── */}
                    <Box sx={{ minWidth: 0, flex: 1, display: 'flex', alignItems: { xs: 'center', sm: 'flex-start' }, flexDirection: 'column' }}>

                        <Typography sx={{ fontSize: { xs: '1.22rem', sm: '1.5rem', md: '1.72rem' }, fontWeight: 700, color: 'white',
                            lineHeight: 1.1, letterSpacing: '-0.025em', textShadow: '0 2px 12px rgba(0,0,0,0.16)',
                            textAlign: { xs: 'center', sm: 'left' }, wordBreak: 'break-word', mb: 0.55,
                        }}>
                            {nombre || '—'}
                        </Typography>

                        {correo && (
                            <Typography sx={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', mb: 1 }}>
                                {correo}
                            </Typography>
                        )}

                        {rolNombre && (
                            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.6, px: 1.2, py: 0.42, borderRadius: '7px',
                                bgcolor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.20)', backdropFilter: 'blur(10px)',
                                transition: 'background 200ms ease', '&:hover': { bgcolor: 'rgba(255,255,255,0.20)' },
                            }}>
                                <Box sx={{ width: 5, height: 5, borderRadius: '50%', bgcolor: secondary, flexShrink: 0 }} />
                                <Typography sx={{ fontSize: '0.6rem', fontWeight: 700, color: 'rgba(255,255,255,0.88)',
                                    letterSpacing: '0.09em', textTransform: 'uppercase', lineHeight: 1,
                                }}>
                                    {rolNombre}
                                </Typography>
                            </Box>
                        )}
                    </Box>
                </Box>
            </Box>
        </Card>

        {(tempImage) &&
        <ModalFormularioDos titulo="Ajustar imagen" onClose={cerrarModal} valor={{}}>
            <ImagenRecortarRotar image={tempImage} onSave={handleSaveCropped} onCancel={cerrarModal} />
        </ModalFormularioDos>
        }

        <BackdropScreen cargando={subiendo} titulo="Subiendo foto de perfil..." />
        </>
    );
};
