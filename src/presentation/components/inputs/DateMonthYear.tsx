
import { ErrorMessage, useField } from 'formik';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateProps } from '../../../interfaces';
import dayjs from 'dayjs';





export const DateMonthYear = ({ label, bloqueo=false, size='', ...props }: DateProps) => {


    const [field, meta] = useField(props);
    const hasError = meta.touched && meta.error;

    
                            

    return (
        <>
            <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                    label={label}
                    disabled={bloqueo} 
                    views={['month', 'year']}
                    value={(field.value) ? dayjs(field.value) : null} 
                    onChange={(newValue: any) => {
                        field.onChange({ target: { name: props.name, value: newValue.$d || newValue._d } });
                    }}
                    slotProps={{
                        openPickerButton: {color: !!hasError ? 'error' : 'default'},
                        textField: {
                            size: size,
                            fullWidth: true,
                            error: !!hasError,
                        },
                    }}
                />
            </LocalizationProvider>
            <ErrorMessage className='error-message' name={ props.name } component="span" />
        </>
    )
}

