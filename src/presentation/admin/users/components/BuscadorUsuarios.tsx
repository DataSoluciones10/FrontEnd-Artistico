
import { useState } from "react";

import { Grid, InputAdornment, TextField } from "@mui/material";
import { Search } from "@mui/icons-material";



export const BuscadorUsuarios = ({ termino, chageTermino }:any) => {


    const [valor, setValor] = useState(termino);
    
    
    // const debounceRef = useRef<any>();
    // const hanldeInputChange = (e:any) => {
    //     e.preventDefault();
    //     const newValor = e.target.value;
    //     setValor(newValor);

    //     if( debounceRef.current )
    //         clearTimeout( debounceRef.current );

    //     debounceRef.current = setTimeout( async() => {
    //         chageTermino(newValor)
    //     }, 700);
    // }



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

        <Grid container sx={{mt:3, mb:2}} >
            <Grid item xs={12} sm={6}>
                <TextField 
                    autoComplete="off"
                    label='Buscar usuario...'
                    variant="outlined" 
                    placeholder='Buscar usuario...'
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
        </Grid>
    )
}
