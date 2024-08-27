
import { Grid, IconButton } from "@mui/material"
import excel from '../../../../assets/iconos/excel.png';




export const FBAUsuariosExcel = ({ funcion }:any) => {


    
    const handlePictureClick = () => {
        const fileSelector = document.querySelector('#fileSelector');
        if (fileSelector instanceof HTMLElement) {
            fileSelector?.click();
        }
    }



    return (

        <Grid sx={{position:'fixed', bottom:20, right:30}}>

            <input type="file" 
                id="fileSelector"
                onChange={ funcion }
                name="file"
                style={{display:'none'}}
            />


            <IconButton sx={{ color: '#fff', backgroundColor: 'green',
                ':hover': {backgroundColor: 'green', opacity: 0.5}, }}
                onClick={ handlePictureClick }
            >
                <img src={excel} style={{width:30}} />
            </IconButton>
        </Grid>


    )
}
