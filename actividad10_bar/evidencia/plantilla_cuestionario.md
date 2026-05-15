# Plantilla de respuestas del cuestionario

Copia aqui tus respuestas o responde directamente en el archivo `CUESTIONARIO_ESTUDIANTE.md`.

## Datos

- Nombre: ____________________
- Grupo: ____________________
- Fecha: ____________________

## Respuestas

1. Un archivo HTML basico debe tener `<!DOCTYPE html>`, la etiqueta `<html>`, `<head>` con metadatos como `<meta charset="UTF-8">` y `<title>`, y `<body>` con el contenido visible. En el proyecto, esa estructura permite que el navegador interprete bien la pagina del bar.

2. Si una etiqueta queda mal cerrada o mal anidada, el navegador puede interpretar mal el arbol del documento. Eso puede romper estilos, mover contenido a lugares inesperados o hacer que JavaScript no encuentre elementos correctamente.

3. Una ruta de archivo es la direccion que le indica al navegador donde esta un recurso. Si la ruta esta mal escrita, el navegador no puede cargar la imagen, el CSS o el JS y por eso el archivo parece faltante.

4. El error es que el archivo real se llama `styles.css` y en el enlace se escribio `style.css`. Se corrige cambiando el `href` a `css/styles.css`.

5. `src` indica la fuente de una imagen o script. `href` se usa para enlazar recursos, como hojas de estilo o enlaces internos. `id` identifica un elemento de forma unica. `class` agrupa elementos para aplicar estilos o logica. `alt` describe una imagen si no carga o para accesibilidad.

6. Un selector de clase se escribe con punto, por ejemplo `.menu-card`. Un selector de identificador se escribe con `#`, por ejemplo `#reservas`. La clase se puede repetir, mientras que el id debe ser unico.

7. El problema es que en HTML y CSS no coinciden los nombres. `.hero-content` no aplica sobre `hero-contnet`. Se corrige escribiendo exactamente el mismo nombre en ambos archivos.

8. El error es que `grips` no existe como valor de `display`. La correccion es `display: grid;`.

9. Si `--dorado` no existe, el navegador no puede resolver ese valor y el degradado falla total o parcialmente. Lo diagnosticaria revisando la consola, inspeccionando la regla CSS y comparando con las variables declaradas en `:root`.

10. Una media query sirve para aplicar estilos solo bajo ciertas condiciones, como el ancho de pantalla. En el ejemplo hay un error de escritura: `max-wdith` debe ser `max-width`. Por eso en celular no se activaba el diseno responsive.

11. Tres herramientas utiles son la consola, para ver errores de JavaScript; la pestaña Elements/Inspector, para revisar estructura HTML y clases; y la pestaña Network/Red, para detectar archivos que no cargan o dan 404.

12. Un error 404 significa que el navegador intento cargar un archivo que no existe en la ruta indicada. En el proyecto puede pasar con CSS, JS o imagenes cuando el nombre del archivo o la carpeta estan mal escritos.

13. La consola sirve para detectar errores de sintaxis, referencias no definidas, problemas con funciones y mensajes de depuracion. Es clave para saber por que JavaScript no esta funcionando.

14. No es recomendable corregir todo al mismo tiempo porque, si algo sale mal, no se sabe que cambio causo el nuevo problema. Es mejor arreglar un error, probar y luego continuar.

15. Una buena bitacora debe incluir archivo afectado, descripcion del error, diagnostico tecnico, correccion aplicada y evidencia o resultado obtenido.

16. 1. Revisar cuidadosamente nombres de archivos y rutas. 2. Probar cada cambio por separado. 3. Usar nombres claros para clases e ids. 4. Validar el codigo en consola e inspector. 5. Documentar cada error y su solucion.

17. El error mas dificil fue el de JavaScript porque rompia toda la ejecucion. Aprendi que HTML, CSS y JavaScript dependen mucho entre si y que en el proximo proyecto revisaria primero rutas, nombres y sintaxis antes de seguir agregando funciones.
