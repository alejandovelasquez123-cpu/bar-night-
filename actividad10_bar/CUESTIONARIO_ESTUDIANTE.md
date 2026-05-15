# Cuestionario de la Actividad 10: "Caza errores"

## Datos del estudiante

- Nombre completo: alejandro velasquez machado____________________
- Grupo: ____________________
- Fecha: _12/05/26___________________
- Nombre del proyecto revisado: Origen Bar de Autor

---

# Parte A. Reconocimiento de sintaxis y estructura HTML

## 1. Estructura basica

Las partes minimas de un archivo HTML son `<!DOCTYPE html>`, la etiqueta `<html>`, un `<head>` con metadatos como `<meta charset="UTF-8">` y `<title>`, y un `<body>` con el contenido visible. En este proyecto esas partes permiten que el navegador lea correctamente la pagina del bar.

## 2. Etiquetas y cierre correcto

Si una etiqueta queda mal cerrada o mal anidada, el navegador puede interpretar mal la estructura del documento. Eso puede romper estilos, mover contenido a lugares inesperados o impedir que JavaScript encuentre los elementos correctos.

## 3. Rutas de archivos

Una ruta de archivo es la direccion que le indica al navegador donde esta un recurso. Si la ruta esta mal escrita, el navegador no puede cargar la imagen, el CSS o el JS y el archivo parece no existir. En el proyecto, eso paso con el logo, la hoja de estilos y el script.

## 4. Enlace de CSS

El error es que el archivo real se llama `styles.css` y en el enlace se escribio `style.css`. Se corrige cambiando el `href` a `css/styles.css`.

## 5. Atributos HTML

`src` indica la fuente de una imagen o script. `href` se usa para enlazar recursos, como hojas de estilo o enlaces internos. `id` identifica un elemento de forma unica. `class` agrupa elementos para aplicar estilos o logica. `alt` describe una imagen si no carga o para accesibilidad.

---

# Parte B. Reconocimiento de errores frecuentes en CSS

## 6. Selectores CSS

La diferencia entre un selector de clase y un selector de identificador es que la clase se escribe con punto, por ejemplo `.menu-card`, y se puede repetir en varios elementos. El identificador se escribe con `#`, por ejemplo `#reservas`, y debe ser unico.

## 7. Clases mal escritas

El problema es que en HTML y CSS no coinciden los nombres. `.hero-content` no aplica sobre `hero-contnet`. Se corrige escribiendo exactamente el mismo nombre en ambos archivos.

## 8. Propiedades invalidas

El error es que `grips` no existe como valor de `display`. La correccion correcta es `display: grid;`.

## 9. Variables CSS

Si `--dorado` no existe, el navegador no puede resolver ese valor y el degradado puede fallar total o parcialmente. Lo diagnosticaría revisando la consola, inspeccionando la regla CSS y comparando con las variables declaradas en `:root`.

## 10. Diseno responsive

Una media query sirve para aplicar estilos solo bajo ciertas condiciones, como el ancho de pantalla. En el ejemplo hay un error de escritura: `max-wdith` debe ser `max-width`. Por eso en celular no se activaba el diseno responsive.

---

# Parte C. Diagnostico tecnico

## 11. Herramientas del navegador

Tres herramientas utiles son la consola, para ver errores de JavaScript; la pestaña Elements/Inspector, para revisar estructura HTML y clases; y la pestaña Network/Red, para detectar archivos que no cargan o dan 404.

## 12. Error 404

Un error 404 significa que el navegador intento cargar un archivo que no existe en la ruta indicada. En el proyecto puede pasar con CSS, JS o imagenes cuando el nombre del archivo o la carpeta estan mal escritos.

## 13. Consola del navegador

La consola sirve para detectar errores de sintaxis, referencias no definidas, problemas con funciones y mensajes de depuracion. Es clave para saber por que JavaScript no esta funcionando.

## 14. Metodo de correccion

No es recomendable corregir todo al mismo tiempo porque, si algo sale mal, no se sabe que cambio causo el nuevo problema. Es mejor arreglar un error, probar y luego continuar.

---

# Parte D. Documentacion y buenas practicas

## 15. Bitacora tecnica

Una buena bitacora debe incluir archivo afectado, descripcion del error, diagnostico tecnico, correccion aplicada y evidencia o resultado obtenido.

## 16. Buenas practicas

1. Revisar cuidadosamente nombres de archivos y rutas.
2. Probar cada cambio por separado.
3. Usar nombres claros para clases e ids.
4. Validar el codigo en consola e inspector.
5. Documentar cada error y su solucion.

## 17. Reflexion final

El error mas dificil fue el de JavaScript porque rompía toda la ejecucion. Aprendi que HTML, CSS y JavaScript dependen mucho entre si y que en el proximo proyecto revisaria primero rutas, nombres y sintaxis antes de seguir agregando funciones.
