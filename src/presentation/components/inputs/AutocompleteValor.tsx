
import { useEffect, useState } from 'react';
import { ErrorMessage, useField } from 'formik';
import { Autocomplete, TextField } from "@mui/material";

import { AutocompleteProps } from '../../../interfaces';





export const AutocompleteValor = ({ label, options=[], bloqueo=false, ...props }: AutocompleteProps) => {

    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;


    const [selectedValue, setSelectedValue] = useState<any>(null); 

    useEffect(() => {
        setSelectedValue(props.value);
    }, [props.value]);



    return (
        <>
            <Autocomplete
                disabled={bloqueo} 
                value={ options.find(valor => valor.valor == selectedValue) || null}
                options={ options }
                onChange={ (_event, newValue) => {
                    setSelectedValue(newValue.valor)
                    field.onChange({ target: {
                        name: props.name, value: newValue ? newValue.valor : '' 
                    }});
                }}
                renderInput={(params) => <TextField
                    {...params} 
                    label={ label }  
                    error={ !!hasError }
                    { ...field } 
                    { ...props }
                    autoComplete="off"
                />}
                getOptionLabel={(option: any) => option.name }
            />
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )
}





