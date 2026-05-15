# Plantilla de bitacora tecnica
# Actividad 10: "Caza errores"

Nombre del estudiante: ____________________

Fecha: ____________________

Proyecto revisado: Origen Bar de Autor

---

## Registro de errores encontrados

| No. | Archivo afectado | Error encontrado | Diagnostico tecnico | Correccion aplicada | Evidencia / resultado |
|---|---|---|---|---|---|
| 1 | `index.html` | Ruta incorrecta del CSS (`css/style.css`) | El navegador no encontraba la hoja de estilos porque el nombre real es `styles.css`. | Se corrigio el `href` a `css/styles.css`. | Los estilos cargaron correctamente. |
| 2 | `index.html` | Ruta incorrecta del logo (`assets/image/...`) | La carpeta real es `assets/img/`. | Se actualizo la ruta a `assets/img/logo-origen.svg`. | El logo se visualiza en la barra superior. |
| 3 | `index.html` | Enlace interno roto (`#menu`) | No existia una seccion con ese `id`. | Se cambio el enlace a `#carta`. | El boton de navegacion lleva a la seccion correcta. |
| 4 | `index.html` | Clase mal escrita (`hero-contnet`) | No coincidía con el selector CSS `.hero-content`. | Se corrigio a `hero-content`. | El contenido principal recupero su estilo. |
| 5 | `index.html` | Llamada incorrecta a la funcion JS (`reservaMesa()`) | La funcion definida es `reservarMesa()`. | Se corrigio el nombre en `onclick`. | El boton ahora desplaza hacia reservas. |
| 6 | `index.html` | ID incorrecto del formulario (`reservationFormm`) | El script buscaba `reservationForm`. | Se corrigio el `id` del formulario. | El evento `submit` funciona. |
| 7 | `index.html` | ID incorrecto del telefono (`phone`) | El JavaScript buscaba `telefono`. | Se cambio el `id` a `telefono`. | La validacion del telefono funciona. |
| 8 | `index.html` | Ruta incorrecta del archivo JS (`js/main.js`) | El archivo real es `js/app.js`. | Se corrigio el `src` del script. | El navegador cargo el script sin error 404. |
| 9 | `css/styles.css` | Variable CSS inexistente (`--dorado`) | La variable declarada es `--gold`. | Se reemplazo por `var(--gold)`. | El degradado del boton se aplica correctamente. |
| 10 | `css/styles.css` | Valor invalido (`display: grips`) | `grips` no existe en CSS; debe ser `grid`. | Se cambio a `display: grid;`. | La grilla del menu se renderiza bien. |
| 11 | `css/styles.css` | Media query mal escrita (`max-wdith`) | El typo impedía que se activara en pantallas pequenas. | Se corrigio a `max-width`. | El diseño responsive funciona en movil. |
| 12 | `js/app.js` | Error de sintaxis en una cadena sin cerrar | Un string incompleto rompe la ejecucion de todo el archivo. | Se cerro la cadena y se agregaron validaciones preventivas. | La consola deja de mostrar error de sintaxis y el formulario responde. |

---

## Reflexion final

### 1. Que error fue mas dificil de encontrar?

Respuesta: El mas dificil fue el error de sintaxis en JavaScript, porque una sola cadena sin cerrar impedia que todo el archivo se ejecutara y eso hacia que varios fallos parecieran distintos.

### 2. Que herramienta te ayudo mas para diagnosticar los errores?

Respuesta: La consola del navegador fue la mas util para detectar el error de JavaScript y la pestaña Network ayudo a confirmar las rutas incorrectas de CSS, JS e imagenes.

### 3. Que aprendiste sobre la relacion entre HTML, CSS y JavaScript?

Respuesta: Aprendi que HTML define la estructura, CSS depende de clases e identificadores correctos para aplicar estilos, y JavaScript necesita IDs, funciones y rutas exactas para interactuar con la pagina sin fallos.

### 4. Que buenas practicas aplicarias en futuros proyectos?

Respuesta: Revisaria nombres de archivos con cuidado, probaria cada cambio por separado, usaria una bitacora de errores, validaria el proyecto en varias pantallas y mantendria una convencion clara para clases, IDs y funciones.
