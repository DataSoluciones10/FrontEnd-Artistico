
import { ErrorMessage, useField } from 'formik';
import { MenuItem, TextField } from "@mui/material";

import { SelectProps } from '../../../interfaces';






export const SelectSencillo = ({ label, options=[], ...props }: SelectProps) => {


    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;


    return (
        <>
            <TextField 
                autoComplete="off"
                select
                label={ label } 
                error={ !!hasError }
                { ...field } 
                { ...props }
            >
                {
                options?.map( (valor: any) => (
                    <MenuItem key={valor} value={(valor === 'NONE') ? '': valor}>{valor}</MenuItem>
                ))
                }
            </TextField>
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )


}
