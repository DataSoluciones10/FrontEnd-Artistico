


export const generarTituloCategoriaTemporada = ( array:any ) => {
    let tituloActivo = 'no-titulo';
    for (const objeto of array) {
        if (objeto.estado) {
            tituloActivo = objeto.nombre;
            break; 
        }
    }
    return tituloActivo
}



// export const colorMedalla: { [key: string]: string } = {
//     'ORO': 'rgba(255, 215, 0, 0.9)',
//     'PLATA': 'rgba(173, 216, 230, 0.9)',
//     'BRONCE': 'rgba(205, 127, 50, 0.9)',
// }