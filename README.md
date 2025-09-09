

# Amigo Secreto

Este proyecto es una aplicación web sencilla que permite organizar un sorteo de *amigo secreto*.  
La finalidad principal es servir como ejercicio de práctica en **lógica de programación con JavaScript**, mientras que el diseño visual ya está resuelto mediante **HTML y CSS**.  

Gracias a esta separación, puedes concentrarte en los fundamentos de programación: arrays, funciones, condicionales, validaciones, interacción con el DOM y almacenamiento en el navegador.

---

## Funcionalidades principales

1. **Gestión de participantes**
   - Agregar nombres a la lista de forma sencilla.
   - Validación: no se aceptan duplicados, los nombres requieren al menos dos caracteres y no se diferencian por mayúsculas o minúsculas.
   - Posibilidad de eliminar un participante en cualquier momento.
   - Botón para limpiar la lista completa.

2. **Interfaz dinámica**
   - Visualización inmediata de los nombres añadidos.
   - Contador automático que muestra el total de participantes.
   - Mensajes de estado (errores o confirmaciones) directamente en la interfaz, evitando depender de ventanas emergentes.

3. **Persistencia**
   - Uso de `localStorage` para mantener la lista incluso si se recarga la página.
   - Esto permite retomar el sorteo sin perder información.

4. **Sorteo**
   - Modo individual: selecciona un amigo secreto al azar de la lista.
   - Modo completo: realiza un emparejamiento total donde cada persona recibe un amigo distinto, evitando asignarse a sí mismos.

5. **Experiencia de usuario**
   - Es posible añadir nombres presionando la tecla Enter.
   - Interfaz clara y centrada en la usabilidad, con botones accesibles para cada acción.

---

## Estructura del proyecto

El proyecto está compuesto por los siguientes archivos:

- **index.html**: contiene la estructura de la aplicación y los elementos de interacción.
- **style.css**: define la apariencia visual, utilizando colores, tipografías y estilos adaptados al diseño.
- **app.js**: incluye la lógica del sorteo y la gestión de la lista de amigos.
- **assets/**: carpeta que contiene las imágenes utilizadas en el encabezado y los botones.
- **README.md**: documentación del proyecto.

---

## Uso

1. Descarga o clona el proyecto en tu equipo.
2. Abre el archivo `index.html` en tu navegador preferido.
3. Ingresa los nombres de los participantes en el campo de texto y presiona el botón "Añadir" (o la tecla Enter).
4. Una vez que tengas al menos dos participantes, puedes:
   - Presionar "Sortear amigo" para obtener un nombre aleatorio.
   - Presionar "Emparejar todos" para asignar a cada persona un amigo secreto distinto.
5. Usa el botón "Limpiar lista" para reiniciar todo en cualquier momento.

No se requiere instalación de dependencias ni servidor adicional; todo el proyecto funciona directamente en el navegador.

---

## Posibles mejoras

Este proyecto se pensó como base para practicar, pero se puede extender fácilmente con ideas como:

- Exportar los resultados a un archivo o enviarlos por correo electrónico.
- Asignar a cada participante un enlace privado para conocer a su amigo secreto sin que los demás lo vean.
- Añadir estilos adicionales o animaciones para mejorar la presentación.
- Adaptar la aplicación para dispositivos móviles con un diseño más responsivo.

---

## Autoría

Este proyecto fue desarrollado como ejercicio de práctica y aprendizaje.  
**Firma: Rookie's David Wolf**
