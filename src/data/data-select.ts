

// Creación y Editar Clubes
export const entidades = ['CLUB', 'ESCUELA-FORMACIÓN', 'COLEGIO'];
// Rama Deportista
export const ramaData = ['DAMA', 'VARON'];
// Tipos de Patin y aplicado a las categorias de temporada no modificar
export const tipoPatin = ['DEPARTAMENTAL', 'RECREATIVO', 'NOVATOS-A', 'NOVATOS-B', 'NOVATOS-C', 'EFICIENCIA-DEBUTANTES'];
// Tipos de Documneto para usuarios y Deportistas
export const tipoDocumento = ['REGISTRO-CIVIL', 'TARJETA-IDENTIDAD', 'CEDULA', 'CEDULA-EXTRANJERIA'];
export const documentoMayor = ['TARJETA-IDENTIDAD', 'CEDULA', 'CEDULA-EXTRANJERIA'];




// Tipos de Competencia
export const tiposCompetencia = ['LIGA', 'FESTIVAL', 'CLASIFICATORIA'];
// Fases de Temporada de Competencia
export const faseTemporadas = ['PUBLICIDAD', 'INSCRIPCIONES', 'PAGOS', 'EN_COMPETENCIA', 'TERMINADA', 'CERRADA'];
// Tipos de Pruebas Para competencias
export const tipoPrueba = ['HABILIDAD', 'REMATES', 'REMATES CON DISTANCIA', 'FONDO', 'FONDO PUNTOS'];
// export const tipoPrueba = ['HABILIDAD', 'SERIES', 'MAS DISTANCIA', 'FONDO', 'FONDO PUNTOS'];
// Si el club o deportista son oficiales o invitados
export const invitados = [ {name:'OFICIAL', valor:false}, {name:'INVITADO', valor:true} ];
// Tipos de Reportes
export const tipoReportes = ['DEPORTISTAS', 'CLUBES', 'ESCUELAS', 'ENTIDADES'];






// Tipos de Bancos para Abonos
export const bancos = ['EFECTIVO', 'BANCOLOMBIA', 'BANCO DE BOGOTA', 'DAVIVIENDA', 'NEQUI', 'DAVIPLATA'];
// // Meses de Pago
// export const mesesPago = ['ENERO', 'FEBRERO', 'MARZO', 'ABRIL', 'MAYO', 'JUNIO', 'JULIO', 'AGOSTO', 'SEPTIEMBRE', 'OCTUBRE', 'NOVIEMBRE', 'DICIEMBRE'];
// Tipos de Pago
export const tiposPago = ['PAGO', 'SALDO', 'DEUDA'];






// //! PENDIENTE Opciones en Toma de Tiempos
// export const observacionTomaTiempos = [
//     'NONE',
//     'NO PERMITIDO POR DIAMETRO DE RUEDA', 
//     'NO PERMITIDO POR FALTA EN LA PRUEBA', 
//     'NO PERMITIDO POR FALTA A OTRO DEPORTISTA', 
//     'NO PERMITIDO POR QUE SEE :(', 
// ];