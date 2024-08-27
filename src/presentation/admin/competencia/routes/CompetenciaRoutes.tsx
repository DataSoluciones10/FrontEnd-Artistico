
import { Route, Routes } from 'react-router-dom'
import { Grid } from '@mui/material'
import { VerCarreraTiempoReal } from '../pages'
import { TerminosCondiciones } from '../../../shared'






export const CompetenciaRoutes = () => {

    return (
        <>
            <Grid container sx={{background:'black', width:'100%', boxSizing:'border-box'}}>
                <Routes>
                    <Route path="/tiempo/:id/real" element={ <VerCarreraTiempoReal /> } />
                    <Route path="/terminos/condiciones" element={ <TerminosCondiciones /> } />
                </Routes>
            </Grid>
        </>
    )
}