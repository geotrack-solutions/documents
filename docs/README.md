<div class="forcesos-home">
  <div class="forcesos-home__brand">
    <img src="./assets/banner.svg" alt="ForceSOS">
    <img src="./assets/Geotrack%20Solutions.png" alt="Geotrack Solutions">
  </div>
</div>

<a id="integración-de-datos-con-forcesos"></a>

# Autogestión de datos para clientes corporativos

ForceSOS es la plataforma de gestión de servicios de Geotrack Solutions. Con esta guía, su organización puede elegir cómo consultar y actualizar directamente los datos de sus clientes o afiliados y sus contratos.

<div class="forcesos-home forcesos-home__timing">
  <p><strong>Activación inmediata</strong><br>Al activar a un cliente mediante una operación individual de la API REST.</p>
  <p><strong>Procesamiento cada 4 horas</strong><br>Las cargas TXT se procesan cada cuatro horas según la programación del servicio. En el portal, consulte el contador de próxima ejecución y el resultado en Historial.</p>
</div>

## Elija cómo gestionar sus datos

<div class="forcesos-home forcesos-home__methods">
  <a href="#/pages/api" class="forcesos-home__method">
    <strong>API REST · Operaciones individuales</strong>
    <span>Consulte o actualice un registro desde su propio sistema. Útil cuando necesita activar a un cliente en el momento.</span>
  </a>
  <a href="#/pages/cargaArchivoClientes" class="forcesos-home__method">
    <strong>API REST · Carga TXT</strong>
    <span>Automatice el envío de muchos registros desde su sistema y obtenga un identificador para dar seguimiento al lote.</span>
  </a>
  <a href="#/pages/manejoInfoCargaArchivo" class="forcesos-home__method">
    <strong>Portal web · XLSX, XLS, CSV y TXT</strong>
    <span>Suba un archivo desde el navegador. Práctico para cargas manuales u ocasionales, sin desarrollar una integración.</span>
  </a>
  <a href="#/pages/manejoInformacionSftp" class="forcesos-home__method">
    <strong>SFTP · Transferencia TXT</strong>
    <span>Automatice entregas periódicas y consulte en las carpetas del servidor si el archivo se procesó correctamente.</span>
  </a>
  <a href="#/pages/procesamientoDatosCorreo" class="forcesos-home__method">
    <strong>Correo electrónico · Envío TXT</strong>
    <span>Envíe el archivo desde un buzón autorizado y reciba en ese mismo buzón el resultado de la validación.</span>
  </a>
</div>

[Requisitos de acceso](pages/introduccion.md) · [Formato TXT](pages/formatoArchivo.md) · [Guía del portal web](pages/manejoInfoCargaArchivo.md) · [Procesamiento y seguimiento de lotes](pages/procesamiento.md)
