
// Validadores reutilizables para TanStack Form.
type Validador = (props: { value: any, fieldApi?: any }) => string | undefined;


// ── Requeridos ────────────────────────────────────────────────────────────────
export const requerido: Validador =
    ({ value }) => !value ? 'Campo Requerido' : undefined;

// false y 0 son válidos, solo vacío / null / undefined fallan.
export const requeridoBool: Validador =
    ({ value }) => (value === '' || value === null || value === undefined) ? 'Campo Requerido' : undefined;

export const minimoUno: Validador =
    ({ value }) => !value?.length ? 'Debe seleccionar por lo menos un valor' : undefined;

// Cronómetro (00:000 o 00:00:000): requerido y con al menos un dígito distinto de cero.
export const tiempoRequerido: Validador =
    ({ value }) => !value ? 'Campo Requerido' : !/[1-9]/.test(String(value)) ? 'El tiempo no puede estar en ceros' : undefined;



// ── Combinadores ──────────────────────────────────────────────────────────────
export const ambos = (validador:Validador) => ({ onChange: validador, onSubmit: validador });


// Encadena validadores y devuelve el primer error.
export const todas = (...validadores:Validador[]): Validador => 
    (props) => validadores.map((validar) => validar(props)).find(Boolean);



// ── Con parámetros ────────────────────────────────────────────────────────────
export const requeridoMsg = (mensaje:string): Validador =>
    ({ value }) => !value ? mensaje : undefined;


export const minimoItems = (cantidad:number, mensaje=`Debe seleccionar por lo menos ${cantidad} valores`): Validador =>
    ({ value }) => (!value || value.length < cantidad) ? mensaje : undefined;


// String(value) para que también sirva en campos type="number".
export const minLongitud = (digitos:number, mensaje=`Mínimo ${digitos} dígitos`): Validador =>
    ({ value }) => (value && String(value).length < digitos) ? mensaje : undefined;


export const maxLongitud = (digitos:number, mensaje=`Máximo ${digitos} dígitos`): Validador =>
    ({ value }) => (value && String(value).length > digitos) ? mensaje : undefined;


export const longitudExacta = (digitos:number, mensaje=`Debe tener ${digitos} dígitos`): Validador =>
    ({ value }) => (value && String(value).length !== digitos) ? mensaje : undefined;


export const minimoValor = (minimo:number, mensaje=`Debe ser mayor o igual a ${minimo}`): Validador =>
    ({ value }) => (value !== '' && value !== null && value !== undefined && Number(value) < minimo) ? mensaje : undefined;


export const maximoValor = (maximo:number, mensaje=`Debe ser menor o igual a ${maximo}`): Validador =>
    ({ value }) => (value !== '' && value !== null && value !== undefined && Number(value) > maximo) ? mensaje : undefined;


export const rango = (minimo:number, maximo:number, mensaje=`Debe estar entre ${minimo} y ${maximo}`): Validador =>
    ({ value }) => (value && (Number(value) < minimo || Number(value) > maximo)) ? mensaje : undefined;


// Teléfono de TFInputTelefono (300-000-0000): cuenta solo los dígitos.
export const telefono = (digitos=10): Validador =>
    ({ value }) => (value && String(value).replace(/\D/g, '').length !== digitos) ? `Debe tener ${digitos} dígitos` : undefined;


export const patron = (regex:RegExp, mensaje:string): Validador =>
    ({ value }) => (value && !regex.test(String(value))) ? mensaje : undefined;


// Formato de correo (va con TFTextField type="email").
export const correo = patron(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Revise el formato del correo');


// Mayor que otro campo del form (ej. hora final > hora inicio; "HH:mm" se compara como texto).
export const mayorQueCampo = (campo:string, mensaje:string): Validador =>
    ({ value, fieldApi }) => (value && value <= fieldApi?.form.getFieldValue(campo)) ? mensaje : undefined;


// No superar otro campo numérico del form (ej. descuento ≤ costo del plan).
export const noSuperarCampo = (campo:string, mensaje:string): Validador =>
    ({ value, fieldApi }) => Number(value) > Number(fieldApi?.form.getFieldValue(campo)) ? mensaje : undefined;


// Igual a otro campo del form (ej. confirmar contraseña).
export const igualQueCampo = (campo:string, mensaje:string): Validador =>
    ({ value, fieldApi }) => value !== fieldApi?.form.getFieldValue(campo) ? mensaje : undefined;
