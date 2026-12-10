
import { useState } from 'react';
import { Box, Button, Slider, Stack, Typography } from '@mui/material';
import { useModalStore } from '../../../store';
import { recortePosicionImage } from '../../../helpers/recortePosicionImage';
import Cropper from 'react-easy-crop';


interface Props {
    image: string;
    onSave: (file: File) => void;
    onCancel: () => void;
}



export const ImagenRecortarRotar = ({ image, onSave, onCancel }: Props) => {


    const { modalFormDosToggle } = useModalStore();
    const [crop, setCrop] = useState({ x: 0, y: 0 });
    const [zoom, setZoom] = useState(1);
    const [rotation, setRotation] = useState(0);
    const [croppedAreaPixels, setCroppedAreaPixels] = useState<any>(null);


    const onCropComplete = (_: any, croppedPixels: any) => {
        setCroppedAreaPixels(croppedPixels);
    };


    const handleSave = async () => {
        const blob = await recortePosicionImage(image, croppedAreaPixels, rotation, 'image/png');
        const file = new File([blob], 'avatar.png', { type: 'image/png' });
        onSave(file);
        modalFormDosToggle(false);
    };



    return (
        <>
        <Box sx={{ position:'relative', width:'100%', height:300, bgcolor:'#333' }}>
            <Cropper
                image={image}
                crop={crop}
                zoom={zoom}
                rotation={rotation}
                aspect={1}
                cropShape="round"
                restrictPosition={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onRotationChange={setRotation}
                onCropComplete={onCropComplete}
            />
        </Box>

        <Stack spacing={2} sx={{ mt: 2 }}>
            <Box>
                <Typography variant="body2" color="text.secondary">Zoom</Typography>
                <Slider
                    min={0.5}
                    max={5}
                    step={0.05}
                    value={zoom}
                    onChange={(_, v) => setZoom(v as number)}
                />
            </Box>

            <Box>
                <Typography variant="body2" color="text.secondary">Rotación</Typography>
                <Slider
                    min={-180}
                    max={180}
                    step={1}
                    value={rotation}
                    onChange={(_, v) => setRotation(v as number)}
                />
            </Box>
        </Stack>

        <Stack direction="row" spacing={2} justifyContent="flex-end" sx={{ mt:3 }}>
            <Button variant="outlined" onClick={() => setCrop({ x:0, y:0 })} sx={{ mr:'auto' }}>
                Centrar
            </Button>
            <Button color="error" variant="contained" onClick={ onCancel }>
                Cancelar
            </Button>
            <Button variant="contained" onClick={ handleSave }>
                Guardar
            </Button>
        </Stack>
        </>

    );
};
