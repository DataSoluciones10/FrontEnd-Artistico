
import { Accordion, AccordionDetails, AccordionSummary, Grid, Typography } from "@mui/material"
import { iconos } from "../../../data"



interface Props {
    titulo: string;
    margin: number;
    children: any;
    expandir?: boolean;
    ancho?: number;
    content?: boolean;
}


export const AcordionScreen = ({ titulo, children, margin, expandir=false, ancho=1, content=false }:Props) => {


    return (

        <Grid container sx={{mt:margin}}>
            <Accordion elevation={3} sx={{width:'100%', py:ancho }} defaultExpanded={expandir}>
                <AccordionSummary expandIcon={iconos['expandir']}>
                    <Typography variant="h3" sx={{color:'black', fontSize:'15px'}}>{ titulo }</Typography>
                </AccordionSummary>

                <AccordionDetails sx={{mt:0, p:(content) ? 0 : 2}}>

                    { children }

                </AccordionDetails>
            </Accordion>
        </Grid>

    )
}
