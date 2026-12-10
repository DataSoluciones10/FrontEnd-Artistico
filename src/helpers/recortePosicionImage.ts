


export const recortePosicionImage = async ( imageSrc:string, pixelCrop:any, rotation=0, 
        outputType:'image/png' | 'image/jpeg'='image/png' ): Promise<Blob> => {


    const image = new Image();
    image.src = imageSrc;
    await new Promise(resolve => (image.onload = resolve));

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    const radians = (rotation * Math.PI) / 180;
    const sin = Math.abs(Math.sin(radians));
    const cos = Math.abs(Math.cos(radians));
    const width = image.width;
    const height = image.height;
    const newWidth = width * cos + height * sin;
    const newHeight = width * sin + height * cos;

    canvas.width = newWidth;
    canvas.height = newHeight;

    // IMPORTANTE: NO pintar fondo → conserva transparencia
    ctx.clearRect(0, 0, newWidth, newHeight);
    ctx.translate(newWidth / 2, newHeight / 2);
    ctx.rotate(radians);
    ctx.translate(-width / 2, -height / 2);
    ctx.drawImage(image, 0, 0);

    const croppedCanvas = document.createElement('canvas');
    const croppedCtx = croppedCanvas.getContext('2d')!;
    croppedCanvas.width = pixelCrop.width;
    croppedCanvas.height = pixelCrop.height;

    // Mantiene transparencia aquí también
    croppedCtx.clearRect(0, 0, pixelCrop.width, pixelCrop.height);
    croppedCtx.drawImage(
        canvas,
        pixelCrop.x,
        pixelCrop.y,
        pixelCrop.width,
        pixelCrop.height,
        0,
        0,
        pixelCrop.width,
        pixelCrop.height
    );

    return new Promise(resolve => {
        croppedCanvas.toBlob(blob => resolve(blob!), outputType, outputType === 'image/jpeg' ? 0.9 : undefined);
    });
};



