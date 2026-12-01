# Manejo de información vía SFTP

## Acceso

Conéctese a `corpftp.forcesos.com` con las credenciales asignadas y el puerto habilitado para su organización. Los puertos documentados son `2002` y `2022`. Configure el cliente con el dominio, ya que su dirección IP puede cambiar.

## Prepare y envíe el archivo

Prepare un [TXT de 22 columnas](formatoArchivo.md#ejemplo-de-registro) y deposítelo en la raíz de su espacio SFTP.

![Vista de las carpetas SFTP](../assets/manejoInformacioSFTP.png)

### Nomenclatura del nombre del archivo

SFTP documenta dos nombres posibles, `nombre_accion_fecha.TXT` y `nombre_fecha.TXT`. Use letras o números en `nombre` y el formato `YYYYMMDD` en `fecha`.

| Acción | Efecto | Ejemplo |
| --- | --- | --- |
| `C` | Cancela los clientes activos incluidos en el archivo. | `CarteraA_C_20270115.TXT` |
| `I` | Crea los clientes nuevos del archivo y actualiza los existentes. | `CarteraA_I_20270115.TXT` |
| `R` | Reemplaza la cartera activa. Crea los registros nuevos, actualiza los existentes y cancela los clientes activos ausentes del archivo. Es la acción predeterminada si se omite el código. | `CarteraA_R_20270115.TXT` o `CarteraA_20270115.TXT` |

> Un reemplazo puede cancelar clientes en toda la cartera. Verifique que el archivo esté completo y que la acción sea la prevista antes de enviarlo.

### Ejemplos

La tabla anterior muestra ejemplos de ambos formatos. Las fechas ilustran la estructura del nombre.

Confirme con Geotrack Solutions qué fecha debe usar en el nombre. Un nombre incorrecto puede impedir el procesamiento.

## Verifique la recepción y la validación

Compruebe que la transferencia terminó y que el archivo se depositó en la raíz. La transferencia confirma la entrega del archivo. El resultado se refleja en las carpetas del servidor después del procesamiento.

## Consulte el resultado final

<a id="procesado-de-información"></a>

El [proceso de lotes](procesamiento.md) se ejecuta cada cuatro horas. Después de procesar el archivo, ForceSOS lo mueve a `success` si se procesó correctamente o a `error` si falla. Si su organización tiene configurada una dirección de notificación, recibirá un resumen de la carga. Consulte el [reporte del lote](reporteProcesamientolote.md) por el medio habilitado.

## Clientes SFTP

![WinSCP](../assets/iconWinSCP.png) [WinSCP](https://winscp.net/)

![FileZilla](../assets/iconfilezilla.svg) [FileZilla](https://filezilla-project.org/)
