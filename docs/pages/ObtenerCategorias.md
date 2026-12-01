# Obtener las categorías

Lista las categorías accesibles con la credencial. Devuelve el identificador, nombre, estado y recuentos de clientes activos, inactivos y totales.

## Solicitud

`GET /api_corporate/public/api/clients/get-categories`

Envíe el encabezado `api-token` según la [configuración de acceso](api.md#conexión-y-autenticación).

## Respuesta

La respuesta se devuelve en formato JSON.



<table style="border-collapse:collapse; width:100%;">
  <tr>
    <td style="background:#333; color:#fff; padding:6px; width:120px;">data</td>
    <td style="border:1px solid #000; padding:6px;">Contiene un arreglo de objetos JSON con la información de las categorías</td>
  </tr>
</table>

![Campos de la respuesta](../assets/categoria.png)

<table style="border-collapse:collapse; width:100%;">
  <tr>
    <td style="background: #333; color: #fff; padding: 8px; width: 120px; border: 1px solid #000;">status</td>
    <td style="padding: 8px; border: 1px solid #000;">
      Contiene la información de estado de la respuesta.
    </td>
  </tr>
</table>


### Ejemplo de respuesta
```json
 {
    "data": [
        {
            "id": "119",
            "category_name": "1",
            "status": "Active",
            "clients_total": "939",
            "active_clients_total": "896",
            "inactive_clients_total": "43"
        },
        {
            "id": "268",
            "category_name": "BASICO",
            "status": "Active",
            "clients_total": "8",
            "active_clients_total": "3",
            "inactive_clients_total": "5"
        }
    ],
    "status": {
        "status_code": "2000",
        "status_message": "Success",
        "description": "Respuesta de la petición web es correcta"
    }
}
```

### Códigos de aplicación

| Código | Condición |
| --- | --- |
| `3005` | Falló la consulta. |

## Ejemplos

Use la URL asignada para su organización.

<div class="api-examples">

<details>
<summary>cURL</summary>

```bash
curl --request GET 'https://monitoreo.forcesos.com/api_corporate/public/api/clients/get-categories' \
  --header 'api-token: {token}'
```

</details>

<details>
<summary>Java (OkHttp)</summary>

```java
OkHttpClient client = new OkHttpClient();
Request request = new Request.Builder()
    .url("https://monitoreo.forcesos.com/api_corporate/public/api/clients/get-categories")
    .get()
    .addHeader("api-token", "{token}")
    .build();
try (Response response = client.newCall(request).execute()) {
    System.out.println(response.body().string());
}
```

</details>

<details>
<summary>PowerShell</summary>

```powershell
$request = @{
    Uri = "https://monitoreo.forcesos.com/api_corporate/public/api/clients/get-categories"
    Method = "Get"
    Headers = @{ "api-token" = "{token}" }
}
Invoke-RestMethod @request | ConvertTo-Json -Depth 10
```

</details>

</div>
