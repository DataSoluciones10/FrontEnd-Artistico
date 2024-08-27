
import { useEffect, useState } from 'react';

import { ErrorMessage, useField } from 'formik';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';
// import CheckBoxOutlineBlankIcon from '@mui/icons-material/CheckBoxOutlineBlank';
// import CheckBoxIcon from '@mui/icons-material/CheckBox';





export const AutocompleteMultiple = ({ label, options=[], disabled=false, ...props }:any) => {

    
    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;

    const [selectedValues, setSelectedValues] = useState<any>([]);


    useEffect(() => {
        setSelectedValues(field.value || []);
    }, [field.value]);



    const handleChange = (valor:any) => {

        // const currentArray = [...selectedValues];
        const newArray = valor.map( (item:any) => item.id );
        setSelectedValues(newArray);
        // valor.forEach((item) => {
        //     if (!currentArray.includes(item.id)) {
        //         currentArray.push(item.id);
        //     }
        // });

        // setSelectedValues(currentArray);
        // console.log({ currentArray });
        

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
                value={options.filter((option:any) => selectedValues.includes(option.id))}
                getOptionLabel={ (option:any) => option.nombre }
                onChange={ (_, newValue) => handleChange(newValue) }
                disableCloseOnSelect
                renderInput={(params) => (
                <TextField
                    autoComplete="off"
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