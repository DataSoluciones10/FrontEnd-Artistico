
import React, { useState } from "react";

import { Button, ButtonGroup, Grid, InputAdornment, TextField } from "@mui/material";
import { Search } from "@mui/icons-material";
import { iconos } from "../../../../data";






export const BuscadorInscripciones = ({ termino, chageTermino, menu }:any) => {


    const [valor, setValor] = useState(termino);



    const hanldeInputChange = (e:any) => {
        e.preventDefault();
        const newValor = e.target.value;
        setValor(newValor);
    }


    const handleKeyDown = (e:any) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const newValor = e.target.value;
            chageTermino(newValor)
        }
    };

    
    

    return (

        <Grid container sx={{mt:1, mb:1, display:'flex', justifyContent:'space-between', alignItems:'center'}}>

            <Grid item xs={12} sm={6}>
                <TextField 
                    autoComplete="off"
                    label='Buscar deportista...'
                    variant="outlined" 
                    placeholder='Buscar deportista...'
                    fullWidth
                    size="small"
                    name="valor"
                    value={valor}
                    onChange={ hanldeInputChange }
                    onKeyDown={handleKeyDown}
                    InputProps={{
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search />
                            </InputAdornment>
                        ),
                    }}
                />
            </Grid>


            <Grid item xs={12} sm={6} sx={{textAlign:{ xs:'left', sm:'right' }, my:{ xs:2} }}>
                <ButtonGroup variant="contained">
                    {menu.map( (item:any) => (
                        <Button key={item.icono} onClick={item.funcion} disabled={item.disabled}>
                            {React.cloneElement(iconos[item.icono], {sx:{color: 'white'}})}
                            {/* { iconos[item.icono] } */}
                        </Button>
                    ))
                    }
                </ButtonGroup>
            </Grid>

        </Grid>
    )
}
