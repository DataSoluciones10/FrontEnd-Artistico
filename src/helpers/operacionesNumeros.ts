




export const separadorMillares = ( numero:any ) => {
    try {
        if( typeof numero !== 'number' ) {
            return 'Numero no valido';
        }

        return numero.toLocaleString('es-CO');
        
    } catch (error) {
        return console.log(error);
    }
}