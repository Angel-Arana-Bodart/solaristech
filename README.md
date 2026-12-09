# SolarisTech V5.0

Aplicación académica TE1020 de Ángel David Arana Bodart, A01742512, grupo 301.

- Sitio: https://angel-arana-bodart.github.io/solaristech/
- Estudio y PDF: https://angel-arana-bodart.github.io/solaristech/estudio.html
- Repositorio: https://github.com/Angel-Arana-Bodart/solaristech

## Uso

Desde Inicio, pulsa «Comenzar estudio V5.0». El aula de demostración está lista para editar. «Cargar equipo del Excel» permite revisar la referencia original y sus incompatibilidades. «Dimensionar para el consumo» busca la configuración factible más pequeña; «Espacio ideal optimizado» sobrescribe las cuatro dimensiones, iguala total y disponible y redondea hacia arriba a una décima.

El estudio contiene inventario de cargas, demanda, arreglo serie/paralelo por MPPT, inversor comercial, batería comercial, autonomía, cabida, presupuesto, tarifa editable, ahorro y recuperación. «Ver propuesta» muestra el reporte; «Descargar PDF» genera el archivo en el navegador; «Imprimir» abre el diálogo de impresión. Secciones de modelos matemáticos en LaTeX y catálogo con fuentes independientes del presupuesto.

## Arquitectura y datos

Sitio estático sin servidor de aplicación, base de datos ni claves. Todos los cálculos y el PDF se ejecutan en el navegador. jsPDF 3.0.4 está incluido con licencia MIT. Las fórmulas están pre-renderizadas con KaTeX 0.16.22 y usan fuentes locales. Las visitas no requieren conectarse a proveedores; el catálogo guarda una consulta fechada, no inventario en vivo.

`study-engine.js` contiene el cálculo; `study-catalog.js`, equipos y precios trazables; `study-report.js`, un modelo de reporte compartido entre vista HTML y PDF; `study-app.js`, interacción y guardado; `study-math.js` y `assets/modelos-v5.tex`, las ecuaciones. Los estudios se guardan bajo `solaristech-study-v5`. No se sobrescriben las claves antiguas. Importación/exportación de estudios V5 por JSON.

Se mantienen `simulacion.html` (celdas, experimento y fotones) y `visualizacion.html` (comparación de áreas y retículas). Estos laboratorios son independientes del dimensionamiento final V5. Las medidas de Visualización se copian mediante un botón explícito; no se supone sincronización automática de equipos, temperaturas ni precios. El estudio V5 es la propuesta de referencia para la entrega.

## Fuentes y supuestos

El contexto académico procede de SP_TE1020 y los programas analítico y sintético. El checklist de entrega final se revisó en SolucionCriterio.pdf. Los archivos del usuario no se publican. La revisión de criterios y pendientes se entrega por chat, fuera de la página.

Se conserva el panel LEAPTON de 730 Wp del Excel y su referencia MIN10000TL-X2 / RES39220K. El Excel confunde algunos rótulos: 49.4 V es Voc, 550 V es límite superior MPPT, y la batería almacena energía. La fila del cargador repite el modelo de batería y no se añade al aula. E18 no modela el ahorro del inventario escolar.

El ejemplo válido selecciona GROWATT SPH10000TL-HU-US y ALP5.0L-E2 US, cuya pareja aparece en lista oficial de compatibilidad; se comprueban voltajes, temperatura, corriente de operación y cortocircuito por MPPT, potencia, CA, puerto de batería, BMS, energía, corriente y potencia del banco. Los coeficientes térmicos de Vmp y la irradiancia extrema son supuestos editables, no parámetros certificados. Los márgenes de instalación no son mínimos normativos.

Si hay una comprobación desfavorable, se conserva el escenario para revisión y se anulan generación, ahorro y retorno válidos. Las entradas incompletas o no numéricas borran los resultados anteriores. PR reúne generación y conversión CA; la eficiencia de respaldo se aplica solo al banco. La energía desplazada se limita al consumo diario y al calendario operativo, sin pagar excedentes. El almacenamiento no genera energía.

En modo catálogo se compran pallets completos de 34 y se instala la cantidad indicada; el sobrante no genera. Se guardan precio, proveedor, enlace, presentación, fecha, impuestos declarados y notas. Los precios de PGI no declaran IVA: el total es preliminar hasta confirmar importe final. La ALP consultada aparece agotada. El modo Excel conserva precios históricos sin trazabilidad comercial; no es una cotización del híbrido alternativo. Los importes capturados son finales y no reciben otro IVA automático. Instalación, estructura y flete son estimaciones editables. No hay cargos por anexos.

## Validación

```text
node tests/study.test.cjs
node tests/installation.test.cjs
node tests/space.test.cjs
node tests/photon.test.cjs
node tests/site.test.cjs
```

Para revisar localmente: `python -m http.server 8000` y abrir `http://localhost:8000/`. El ejemplo manual suma 5.508 kWh/día y 946 W, 1101.6 kWh/año con 200 días. 14 módulos suman 10.22 kWp y 40.88 kWh/día con HSP 5 y PR 0.8. Dos ALP dan 7.3728 kWh útiles hasta CA con DoD 0.8 y eficiencia 0.9. Se limita el ahorro a 1101.6 kWh/año: 4480.2072 MXN brutos, 3480.2072 netos tras mantenimiento. La compra por pallet y los precios consultados dan 244536.65 MXN preliminares. El retorno largo es un resultado del modelo, no una promesa comercial.

Se verificaron escenarios incompatibles, cero consumo, cero tarifa, exceso por lado, importes finales sin IVA duplicado, redondeo de espacio y consistencia del reporte. Revisar también en incógnito, otro dispositivo físico y con mediciones reales antes de declarar una validación de campo. Una prueba de anchura reducida no equivale a otro dispositivo.

## Publicación

GitHub Pages sirve `main` desde la raíz. No se requiere compilar. Los recursos relacionados de la V5 llevan el mismo identificador de versión para evitar mezclar HTML reciente con JavaScript antiguo. Al modificarlos, actualizar sus URL conjuntamente. Conservar `assets/`, `vendor/` y `.nojekyll`.

### Anexo de ecuaciones V5.0.1

La vista previa y el PDF contienen 45 ecuaciones del archivo modelos-v5.tex, separadas por renglón y agrupadas en ocho temas. La vista previa conserva KaTeX/MathML; el PDF inserta representaciones matemáticas de alta resolución con fracciones, subíndices, sumatorias y símbolos. Los recursos se pre-renderizan y se incluyen en study-report-equations.js; no se necesita una conexión a un servicio de LaTeX. El cambio es de presentación y no modifica el motor ni las cifras del estudio.

## V5.1 · Intro, tema y visualización de dos cadenas

La portada presenta un sol naranja que ilumina un panel, lo rodea y da paso al logo actual. Se muestra una vez por sesión, puede omitirse con el botón o Escape y repetirse desde el pie. Respeta movimiento reducido. El modo oscuro es compartido por las cuatro páginas, sigue inicialmente al sistema y conserva la elección explícita en este navegador; el PDF sigue usando una presentación clara para impresión.

Visualización ahora usa dos cadenas de igual longitud en MPPT independientes. No se conectan físicamente en paralelo en una única entrada: eso sumaría corrientes y excedería los límites del inversor. Se limita Voc en frío a 500 V por cadena y se ajustan las cantidades impares a pares. El espacio ideal usa al menos dos filas, conservando reservas, sombra y redondeo a décimas. A 0 °C, cada cadena admite como máximo nueve módulos y se proponen hasta 18; el arreglo de referencia es 7 + 7. El estudio V5 mantiene su dimensionamiento independiente y sus comprobaciones propias; no se altera silenciosamente su cálculo por esta política del laboratorio de Visualización.

La escena de fotones tiene un sol ilustrado y una capa activa con apariencia de panel. La decoración no cambia el modelo óptico ni los colores de longitud de onda. Se conservan pausa, movimiento reducido, reflexión, absorción, transmisión, umbral y contadores. Es un corte didáctico de semiconductor; no se afirma que la luz transmitida atraviese todos los materiales de un módulo comercial.

## V5.2
Flyer educativo con imagen proporcionada, resumen de SolarisTech y descarga. Línea de tiempo de 21 solicitudes y aclaraciones accesible junto a Repetir intro. Navegación y estilos compatibles con ambos temas.
