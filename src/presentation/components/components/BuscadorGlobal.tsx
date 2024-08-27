
import { useRef, useState } from "react";

import { Grid, InputAdornment, TextField } from "@mui/material";
import { Search } from "@mui/icons-material";




// interface Props {
//     label: string;
//     funcion1: (inscripcion:any) => void;
// }


export const BuscadorGlobal = ({ label, termino, chageTermino }:any) => {


    const debounceRef = useRef<any>();
    const [valor, setValor] = useState(termino);


    const hanldeInputChange = (e:any) => {
        e.preventDefault();
        const newValor = e.target.value;
        setValor(newValor);

        if( debounceRef.current )
            clearTimeout( debounceRef.current );

        debounceRef.current = setTimeout( async() => {
            chageTermino(newValor)
        }, 700);
    }


    
    

    return (

        <Grid container sx={{mt:1, mb:2}} >
            <Grid item xs={12} sm={6}>
                <TextField 
                    autoComplete="off"
                    label={label}
                    variant="outlined" 
                    placeholder={label}
                    fullWidth
                    size="small"
                    name="valor"
                    value={valor}
                    onChange={ hanldeInputChange }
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
