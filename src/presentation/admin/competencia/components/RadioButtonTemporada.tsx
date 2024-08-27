
import { FormControl, FormControlLabel, Grid, Radio, RadioGroup, Typography } from "@mui/material"






export const RadioButtonTemporada = ({ titulo, menu, setMenu }:any) => {



    
    const handleCambioFase = async(item:any) => {
        const resp = menu.map( (valor:any) => {
            return {
                ...valor,
                estado: (valor._id === item._id) ? true : false
            }
        });
        await setMenu(resp)
    }




    return (

        <Grid item xs={ 12 } sx={{mt:4}}>
            <Typography variant='h4' sx={{mb:2, fontSize:'18px'}}>{ titulo }</Typography>

            <FormControl sx={{mb:2, width:'100%',}}>
                    <RadioGroup row sx={{width:'100%', margin:'auto', display:'flex', justifyContent:'center'}}>
                        {menu.map( (item:any) => (
                            <FormControlLabel key={item._id} sx={{'& .MuiTypography-body1': {fontSize: '12px', fontWeight:'bold'}}}
                                value="1" control={<Radio />} label={item.nombre} labelPlacement="top" checked={item.estado}
                                onChange={ () => handleCambioFase(item) }
                            />
                        ))}
                </RadioGroup>
            </FormControl>
        </Grid>

    )


}
