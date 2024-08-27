
import { Grid, Typography } from '@mui/material';
// import empresa from '../../assets/empresa/joy.png';






export const TerminosCondiciones = () => {
    return (
        <Grid container sx={{minHeight:'100vh', backgroundColor:'#FFFFFF'}}>
            {/* <Grid item
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    width: '70%', 
                    height: '70%', 
                    backgroundImage: `url(${empresa})`,
                    backgroundSize: 'contain', 
                    backgroundPosition: 'center',
                    backgroundRepeat: 'no-repeat',
                    backgroundAttachment: 'fixed',
                    opacity: 0.1,
                    transform: 'translate(-50%, -50%)', 
                    pointerEvents: 'none',
                }}
            /> */}

            <Grid container sx={{width:{xs:'80%', sm:'70%'}, margin:'auto', mt:5, flexDirection:'column', color:'#7A7A7A',height:'100%'}}>
                <Typography variant='h1' sx={{mb:5, textAlign:'center', fontSize:'25px', color:'#7A7A7A'}}>POLÍTICA DE PROTECCIÓN DE DATOS</Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Quién se responsabiliza del tratamiento de tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>Responsable de los datos: JOY & SPORTS LOGISITICS</Typography>
                
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Cuáles son tus derechos cuando nos facilitas tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Cualquier persona tiene derecho a obtener confirmación sobre si estamos tratando datos personales que les conciernen o no. En este sentido, tienes derecho a solicitar.
                </Typography>


                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    <strong style={{fontSize:'18px'}}>Acceso: </strong>
                    La persona que nos facilita sus datos tendrá derecho a obtener del responsable del tratamiento confirmación de si se están tratando o no los datos que le concierne, así como información detallada acerca de determinados aspectos del tratamiento que se esté llevando a cabo.
                </Typography>

                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    <strong style={{fontSize:'18px'}}>Rectificación: </strong>
                    La persona que nos facilita sus datos tendrá derecho a obtener la rectificación de los datos personales inexactos que le conciernen o a que se completen aquellos que fueran incompletos.
                </Typography>

                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    <strong style={{fontSize:'18px'}}>Supresión: </strong>
                    La persona que nos facilita sus datos tendrá derecho a solicitar la supresión de sus datos personales; en todo caso la supresión estará sujeta a los límites establecidos en la norma reguladora.
                </Typography>

                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    <strong style={{fontSize:'18px'}}>Limitación de su tratamiento: </strong>
                    La persona que nos facilita sus datos tendrá derecho a solicitar la limitación del tratamiento de sus datos de carácter personal.
                </Typography>

                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    <strong style={{fontSize:'18px'}}>Oposición al tratamiento: </strong>
                    En determinadas circunstancias, y por motivos relacionados con su situación particular, las personas que nos facilitan sus datos podrán oponerse al tratamiento de los mismos. La entidad dejará de tratarlos, salvo por motivos legítimos, imperiosos, o el ejercicio o la defensa de posibles reclamaciones.
                </Typography>

                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    <strong style={{fontSize:'18px'}}>Derecho a la portabilidad de sus datos: </strong>
                    La persona que nos facilita sus datos tendrá derecho a recibir los datos personales que le incumban, aquellos que haya facilitado a la persona responsable del tratamiento, en un formato estructurado, de uso común y de lectura mecánica, así como a transmitirlos a cualquiera otra persona que pueda ser responsable del tratamiento.
                </Typography>

                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Puede ejercer los referidos derechos dirigiéndose a la persona responsable. Para ello, puede utilizar los datos de contacto facilitados al inicio del presente documento. Si desea obtener información adicional respecto al ejercicio de sus derechos, también https://mintic.gov.co/portal/715/articles-2627_Resolucion_2238_de_2024.pdf 
                </Typography>

                <Typography variant='h2' sx={{mt:5, textAlign:'center'}}>PARA QUE USAMOS TUS DATOS</Typography>
                <Typography variant='h3' sx={{mb:5, textAlign:'center'}}>LEY 1581 DE 2012</Typography>



                <Typography variant='h2' sx={{textAlign:'left', mb:1}}>DATOS PERSONALES</Typography>
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Con qué finalidad tratamos tus datos personales?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>La gestión y notificación de brechas de seguridad.</Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Durante cuánto tiempo trataremos sus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Se conservarán durante el tiempo necesario para cumplir con la finalidad para la que se recabaron y para determinar las posibles responsabilidades que se pudieran derivar de dicha finalidad y del tratamiento de los datos. Una vez pasado dicho tiempo serán cancelados / suprimidos de oficio.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Por qué tratamos tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>Obligación legal del responsable.</Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿A qué personas se comunicarán tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:5}}>Otros órganos de la administración pública.</Typography>
                

                
                <Typography variant='h2' sx={{textAlign:'left', mb:1}}>TRATAMIENTO DE COMUNICACIONES COMERCIALES</Typography>
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Con qué finalidad tratamos tus datos personales?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Realización de acciones y comunicaciones comerciales y de marketing para informar y fidelizar clientes.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Durante cuánto tiempo trataremos sus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Se conservarán durante el tiempo necesario para cumplir con la finalidad para la que se recabaron y para determinar las posibles responsabilidades que se pudieran derivar de dicha finalidad y del tratamiento de los datos. Una vez pasado dicho tiempo serán cancelados / suprimidos de oficio.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Por qué tratamos tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Interés legítimo del responsable, Consentimiento del interesado.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿A qué personas se comunicarán tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:5}}>
                    No se ceden datos a terceros, salvo obligaciones legales.
                </Typography>




                <Typography variant='h2' sx={{textAlign:'left', mb:1}}>IDEAS CLARAS DE LA LEY 1581 DE 2012</Typography>
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Con qué finalidad tratamos tus datos personales?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Gestionar y dar respuesta a solicitudes de información y presupuesto, así como mantener contacto con fines profesionales o empresariales con las personas físicas, incluidas las que representan a personas jurídicas, con las que la entidad mantiene relación.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Durante cuánto tiempo trataremos sus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Se conservarán durante el tiempo necesario para cumplir con la finalidad para la que se recabaron y para determinar las posibles responsabilidades que se pudieran derivar de dicha finalidad y del tratamiento de los datos. Una vez pasado dicho tiempo serán cancelados / suprimidos de oficio.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Por qué tratamos tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Interés legítimo del responsable.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿A qué personas se comunicarán tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:5}}>
                    No se ceden datos a terceros, salvo obligaciones legales.
                </Typography>



                <Typography variant='h2' sx={{textAlign:'left', mb:1}}>TRATAMIENTO DE EJERCICIO DE LOS DERECHOS</Typography>
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Con qué finalidad tratamos tus datos personales?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Gestión del ejercicio de los derechos contemplados en la legislación de protección de datos y de las hojas de reclamaciones.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Durante cuánto tiempo trataremos sus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Se conservarán durante el tiempo necesario para resolver las reclamaciones.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Por qué tratamos tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Obligación legal del responsable.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿A qué personas se comunicarán tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:5}}>
                    Otros órganos de la administración pública.
                </Typography>



                <Typography variant='h2' sx={{textAlign:'left', mb:1}}>TRATAMIENTO DE COMERCIALIZACIÓN DE PRODUCTOS</Typography>
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Con qué finalidad tratamos tus datos personales?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Prestación propia de la distribución o comercialización de nuestros productos, Gestión fiscal y contable con la finalidad de cumplir con obligaciones legales.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Durante cuánto tiempo trataremos sus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Se conservarán durante el tiempo necesario para cumplir con la finalidad para la que se recabaron y para determinar las posibles responsabilidades que se pudieran derivar de dicha finalidad y del tratamiento de los datos. Una vez pasado dicho tiempo serán cancelados / suprimidos de oficio.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Por qué tratamos tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Relación contractual para la ejecución de un contrato.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿A qué personas se comunicarán tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:5}}>
                    Administración tributaria, Organizaciones o personas directamente relacionadas con el responsable.
                </Typography>



                <Typography variant='h2' sx={{textAlign:'left', mb:1}}>TRATAMIENTO DE PROVEEDORES</Typography>
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Con qué finalidad tratamos tus datos personales?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Gestión de la relación comercial con proveedores.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Durante cuánto tiempo trataremos sus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Se conservarán durante el tiempo necesario para cumplir con la finalidad para la que se recabaron y para determinar las posibles responsabilidades que se pudieran derivar de dicha finalidad y del tratamiento de los datos. Una vez pasado dicho tiempo serán cancelados / suprimidos de oficio.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Por qué tratamos tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Relación contractual para la ejecución de un contrato.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿A qué personas se comunicarán tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:5}}>
                    Bancos, cajas de ahorro y cajas rurales, Administración tributaria.
                </Typography>





                <Typography variant='h2' sx={{textAlign:'left', mb:1}}>TRATAMIENTO DE SELECCIÓN DE PERSONAL</Typography>
                <Typography variant='h2' sx={{textAlign:'left'}}>¿Con qué finalidad tratamos tus datos personales?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Gestión de la relación con los candidatos a un empleo en la entidad.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Durante cuánto tiempo trataremos sus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Se conservarán durante el tiempo necesario para cumplir con la finalidad para la que se recabaron y para determinar las posibles responsabilidades que se pudieran derivar de dicha finalidad y del tratamiento de los datos. Una vez pasado dicho tiempo serán cancelados / suprimidos de oficio.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿Por qué tratamos tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:2}}>
                    Consentimiento del interesado.
                </Typography>

                <Typography variant='h2' sx={{textAlign:'left'}}>¿A qué personas se comunicarán tus datos?</Typography>
                <Typography variant='body1' sx={{textAlign:'left', mb:5}}>
                    No se ceden datos a terceros, salvo obligaciones legales.
                </Typography>
            </Grid>
        </Grid>

    )
}
