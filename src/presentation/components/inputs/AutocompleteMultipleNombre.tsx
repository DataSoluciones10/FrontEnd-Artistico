
import { useEffect, useState } from 'react';
import { ErrorMessage, useField } from 'formik';
import { Autocomplete, TextField } from "@mui/material";

import { AutocompleteProps } from '../../../interfaces';





export const AutocompleteMultipleNombre = ({ label, options=[], bloqueo=false, handleFunction=null, ...props }: AutocompleteProps) => {

   
    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;

    const [selectedValues, setSelectedValues] = useState<any>([]);


    useEffect(() => {
        setSelectedValues(field.value || []);
    }, [field.value]);



    const handleChange = (valor:any) => {
        const newArray = valor.map( (item:any) => item.nombre );
        setSelectedValues(newArray);

        field.onChange({
            target: {
                name: props.name,
                value: newArray,
            },
        });
    };




    return (
    
        <>
            <Autocomplete
                multiple
                options={options}
                value={options.filter((option:any) => selectedValues.includes(option.nombre))}
                getOptionLabel={ (option:any) => option.nombre }
                onChange={ (_, newValue) => handleChange(newValue) }
                disableCloseOnSelect
                renderInput={(params) => (
                <TextField
                    {...params}
                    label={label}
                    error={!!hasError}
                />
                )}
            />
            <ErrorMessage className='error-message' name={props.name} component="span" />

        </>

    )
}