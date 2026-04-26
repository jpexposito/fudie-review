<div align="justify;">

# Fudie Web Components con lit-html

Solución práctica de migracion de tres componentes Angular a Web Components nativos usando `lit-html` como motor de templates.

<p align="center">
  <img src="images/fudie.svg" alt="Frutería DAM" width="200">
</p>

## Estructura del proyecto

```text
/
├── index.html
├── main.js
└── components/
   ├── fudie-form-control.js
   ├── fudie-calendar.js
   └── fudie-dialog.js
```

## Componentes seleccionados

- `fudie-form-control`
- `fudie-calendar`
- `fudie-dialog`

La demo incluida en [index.html](/tmp/fudie-review/index.html) permite probar los tres componentes sin build tools, importando los modulos ES directamente desde el navegador.

## Justificacion por componente

### 1. fudie-form-control

Este componente representa un campo de texto reusable con etiqueta, placeholder y estado deshabilitado.

### 2. fudie-calendar

Este componente implementa un calendario mensual con cambio de mes, seleccion de fecha y renderizado real en cuadricula semanal.

### 3. fudie-dialog

Este componente implementa un dialogo simple con apertura, cierre, backdrop y slots para contenido proyectado.

## Ejecucion

Como usa modulos ES y dependencias desde CDN, debe abrirse con un servidor local.

```bash
cd /tmp/fudie-review
python3 -m http.server 8000
```

Despues abre en el navegador:

```text
http://localhost:8000
```

## Comportamiento demostrado en la demo

- `fudie-form-control` actualiza el texto y emite eventos de cambio
- `fudie-calendar` permite navegar por meses y seleccionar una fecha
- `fudie-dialog` permite abrir y cerrar el dialogo con click y con la tecla `Escape`
- [main.js](/tmp/fudie-review/main.js) escucha los eventos y muestra su salida en pantalla

</div>