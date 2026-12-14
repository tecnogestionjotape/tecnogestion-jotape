# Bitácora del sitio — DEMO de cartelería digital

## 2026-12-13 — Sustitución de tarjeta y aviso de propiedad intelectual

- Reemplazada la tarjeta de Control de Stock por Cartelería Digital para Farmacias.
- El botón abre https://farmaciamarconetti-demo.pages.dev/ en una pestaña segura.
- Traducidos nombre, descripción y botón de la tarjeta al español, inglés y portugués.
- Añadido «Acerca de…» al pie en los tres idiomas, con titularidad del contenido propio, respeto por las marcas de terceros y aclaración sobre el alcance ilustrativo de las demos.
- La navegación del pie permanece en una sola línea; en pantallas angostas se puede desplazar horizontalmente.
- Sin cambios al sistema productivo de Farmacia Marconetti.


## 2026-12-14 — Corrección de tarjetas y traducciones

- Corregida una apertura duplicada de `.app-card` en la tarjeta de Cartelería Digital, que provocaba un marco anidado y hacía parecer que había dos tarjetas superpuestas.
- Quitadas de `setLanguage` las referencias a las tarjetas antiguas de órdenes de trabajo y vencimientos, ya retiradas del HTML. Esas referencias nulas interrumpían la traducción y dejaban el resto de la sección en español.
- Conservadas las traducciones actuales de S.I.M.E., Si.R.A., TG Gestión Docente y Cartelería Digital para español, inglés y portugués.
- Actualizadas las versiones de caché de CSS y JavaScript para que el navegador reciba los archivos vigentes.
- Verificada la estructura: cuatro tarjetas, sin IDs duplicados y sin referencias de traducción a elementos inexistentes.

## 2026-12-14 — Restauración de Control de Vencimientos

- Restaurada la tarjeta `Control de Vencimientos` y su destino de demostración preexistente.
- La tarjeta de `Control de Stock` continúa retirada; Cartelería Digital para Farmacias conserva su tarjeta independiente.
- Reactivada la traducción de Control de Vencimientos en español, inglés y portugués.
- Verificada la estructura HTML: ninguna tarjeta anidada y todos los identificadores usados por `setLanguage` existen en la página.

## 2026-12-14 — Icono de Recuperación de Equipos

- Reemplazado el icono de Linux por `fa-screwdriver-wrench`, más acorde con la recuperación y puesta a punto de equipos.
- El diseño responsive quedó comprobado por el titular en celulares y tablets; no se modificaron sus estilos.


## 2026-12-14 — Restauración de demo de Órdenes de Trabajo

- Restaurada como tarjeta independiente dentro de la grilla de desarrollos.
- Reincorporados los accesos originales al Panel Taller y al Portal Cliente.
- Añadida la traducción de título, categoría, descripción y botones al inglés y portugués.
- Conservadas las tarjetas de S.I.M.E., Si.R.A., TG Gestión Docente, Control de Vencimientos y Cartelería Digital; Control de Stock sigue retirado.
- Añadidos atributos de apertura segura a los dos enlaces externos y actualizado el parámetro de caché de JavaScript.


## 2026-12-14 — Reorganización de la sección Software

- La presentación de la sección ocupa ahora todo el ancho disponible.
- Separadas las seis tarjetas en dos grupos: instituciones educativas (S.I.M.E., Si.R.A. y TG Gestión Docente) y empresas o comercios (Órdenes de Trabajo, Control de Vencimientos y Cartelería Digital).
- Las tarjetas usan tres columnas en escritorio, dos en tabletas y una en celulares; se redujo ligeramente su relleno para dar espacio al conjunto.
- Añadidos subtítulos traducidos al español, inglés y portugués; se conservaron las traducciones de cada tarjeta y todos sus enlaces.
- No se alteraron aplicaciones, destinos ni contenido de las demostraciones.


## 2026-12-14 — Equilibrio visual de las tarjetas

- Se condensaron las descripciones de las seis demos para que mantengan una extensión visual similar sin perder su propósito.
- Reservado un alto mínimo de dos líneas para las descripciones, de modo que los botones queden alineados sin recortar texto.
- Actualizadas las descripciones en español, inglés y portugués; actualizadas las versiones de caché de CSS y JavaScript.
- Se conserva la grilla responsive de tres columnas en escritorio, dos en tabletas y una en celulares.


## 2026-12-14 — Nombre de la tarjeta de Gestión Docente

- La tarjeta pasa a identificarse como **Si.G.D. — Sistema de Gestión Docente** en español.
- Para inglés y portugués, el acrónimo y su expansión se adaptan al idioma: **T.M.S. — Teacher Management System** y **S.G.D. — Sistema de Gestão Docente**.
- Se conserva el enlace a la DEMO, la descripción, el badge y el resto del contenido.
- Actualizada la versión de caché del JavaScript.


- Se preserva el salto de línea entre la sigla y el nombre completo de Si.G.D., igual que en las tarjetas S.I.M.E. y Si.R.A.; actualizado el caché de estilos.
