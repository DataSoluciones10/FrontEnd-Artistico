


export const renovarNuevoNumeroCompetencia = (array:any, resp:any) => {
    return array.map( (n:any) => {
        if(n.numero_competencia._id === resp.id){
            return { ...n, numero_competencia: { ...n.numero_competencia, numero_competencia: resp.numero_competencia } }
        }
        return n;
    });
}







export const categoriasXTipoCompetencia = (competencia:any, patin:string) => {
    if (!competencia || !patin) return [];

    const categorias:any = {
        LIGA: {
            SEMIPROFESIONAL: ['5', '6' ,'7', '8', '9', '10', '11', '12', '13-14', '15+', 'master'],
            PROFESIONAL: ['7', '8', '9', '10', '11', '12', '13', '14', '15-16', '17+', 'master'],
            LIGADOS: ['7', '8', '9', '10', '11', '12', '13', '14', '15-16-17', '18+'],
        },
        FESTIVAL: {
            default: ['5', '6', '7', '8', '9', '10', '11', '12', '13', '14', '15', '16', '17', '18+'],
        },
        CLASIFICATORIA: {
            default: ['5-6', '7-8', '9-10', '11-12', '13-14', '15+'],
        }
    };

    const tipoCompetencia = categorias[competencia.tipo_competencia];
    if (!tipoCompetencia) return [];
    return tipoCompetencia[patin] || tipoCompetencia.default;
}