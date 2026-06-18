# 🔐 Panel de Administración - Constructora Premium

Documentación completa del panel de administración para gestionar el sitio web de la constructora.

## 📋 Tabla de Contenidos

1. [Acceso al Panel](#acceso-al-panel)
2. [Dashboard](#dashboard)
3. [Gestión de Unidades](#gestión-de-unidades)
4. [Tours Virtuales 360°](#tours-virtuales-360)
5. [Blog de Noticias](#blog-de-noticias)
6. [Seguridad](#seguridad)
7. [Solución de Problemas](#solución-de-problemas)

---

## 🚪 Acceso al Panel

### URL de Acceso
```
http://localhost:3000/admin/login
```

### Credenciales por Defecto
- **Usuario:** `admin`
- **Contraseña:** `admin123`

> ⚠️ **IMPORTANTE:** Cambia estas credenciales en producción editando el archivo `server.js` líneas 63-67.

### Cambiar Credenciales

Para cambiar las credenciales de acceso, edita el archivo `server.js`:

```javascript
const adminUser = {
  username: 'tu_nuevo_usuario',
  password: bcrypt.hashSync('tu_nueva_contraseña', 10),
  email: 'tu_email@ejemplo.com'
};
```

---

## 📊 Dashboard

El dashboard es la página principal del panel de administración y muestra:

### Estadísticas en Tiempo Real
- **Total de Unidades:** Cantidad total de propiedades
- **Unidades Vendidas:** Número de unidades vendidas
- **Unidades Reservadas:** Número de unidades reservadas
- **Unidades Disponibles:** Número de unidades disponibles

### Gráfico de Ventas
Visualización del porcentaje de ventas con barra de progreso que muestra:
- Porcentaje vendido (verde)
- Porcentaje reservado (naranja)
- Porcentaje disponible (gris)

### Accesos Rápidos
Botones de acceso directo para:
- Crear nueva unidad
- Crear nuevo tour 360°
- Crear nueva noticia
- Ver sitio público

### Resumen de Contenido
- Total de tours virtuales 360°
- Total de noticias en el blog

---

## 🏠 Gestión de Unidades

### Listar Unidades

**Ruta:** `/admin/unidades`

Muestra una tabla con todas las unidades registradas:
- ID
- Imagen miniatura
- Nombre
- Tipo (2, 3, 4 ambientes, etc.)
- Superficie
- Precio
- Estado (Disponible, Vendido, Reservado)
- Acciones (Editar, Eliminar)

### Crear Nueva Unidad

**Ruta:** `/admin/unidades/nueva`

#### Campos Requeridos:
- **Nombre:** Nombre descriptivo de la unidad
- **Tipo:** Tipo de unidad (ej: "2 Ambientes", "3 Ambientes")
- **Superficie:** Superficie en m² (ej: "45m²")
- **Precio:** Precio de venta (ej: "$85,000")
- **Estado:** Disponible, Reservado o Vendido
- **Imagen:** Foto principal de la unidad (JPG, PNG, GIF, WEBP - máx 10MB)
- **Plano:** Plano de la unidad (JPG, PNG, GIF, WEBP - máx 10MB)

#### Proceso:
1. Completa todos los campos requeridos
2. Sube las imágenes (se guardan en `/public/images/uploads/`)
3. Haz clic en "Crear Unidad"
4. Serás redirigido a la lista con un mensaje de confirmación

### Editar Unidad

**Ruta:** `/admin/unidades/editar/:id`

- Todos los campos son editables
- Las imágenes son opcionales (si no subes nuevas, se mantienen las actuales)
- Los cambios se reflejan inmediatamente en el sitio público

### Eliminar Unidad

- Haz clic en el botón de eliminar (icono de papelera)
- Confirma la acción en el modal
- La unidad se elimina permanentemente

> ⚠️ **Nota:** La eliminación es permanente y no se puede deshacer.

---

## 🌐 Tours Virtuales 360°

### Listar Tours

**Ruta:** `/admin/tours`

Muestra tarjetas con todos los tours virtuales:
- Imagen de portada
- Título
- Descripción
- URL del tour
- Estado (Activo/Inactivo)
- Acciones (Ver, Editar, Eliminar)

### Crear Nuevo Tour

**Ruta:** `/admin/tours/nuevo`

#### Campos Requeridos:
- **Título:** Nombre del tour (ej: "Tour Virtual - Departamento Modelo")
- **Descripción:** Descripción breve del tour
- **URL del Tour 360°:** Link completo al tour virtual
  - Puede ser de plataformas como:
    - Matterport
    - Kuula
    - 360Cities
    - Cualquier servicio de tours 360°
- **Imagen de Portada:** Imagen representativa (JPG, PNG, GIF, WEBP - máx 10MB)
- **Estado:** Activo (visible) o Inactivo (oculto)

#### Ejemplo de URL:
```
https://my.matterport.com/show/?m=XXXXXXXXX
https://kuula.co/share/XXXXXXX
```

### Integración en el Sitio Público

Los tours activos se muestran automáticamente en:
- Página principal (sección "Tours Virtuales 360°")
- Solo se muestran tours con estado "Activo"

---

## 📰 Blog de Noticias

### Listar Noticias

**Ruta:** `/admin/noticias`

Tabla con todas las noticias:
- ID
- Imagen miniatura
- Título y resumen
- Categoría
- Autor
- Fecha de publicación
- Estado (Publicado/Borrador)
- Acciones (Ver, Editar, Eliminar)

### Crear Nueva Noticia

**Ruta:** `/admin/noticias/nueva`

#### Campos Requeridos:
- **Título:** Título de la noticia
- **Resumen:** Breve descripción (aparece en vistas previas)
- **Contenido:** Contenido completo de la noticia
- **Categoría:** 
  - Avances
  - Novedades
  - Eventos
  - Noticias
- **Autor:** Nombre del autor (por defecto: "Constructora Premium")
- **Imagen Destacada:** Imagen principal (JPG, PNG, GIF, WEBP - máx 10MB)
- **Estado:** Publicado o Borrador

#### Características:
- **Slug Automático:** Se genera automáticamente desde el título
  - Ejemplo: "Inicio de Obra" → "inicio-de-obra"
- **Fecha de Publicación:** Se asigna automáticamente al publicar
- **Borradores:** Las noticias en borrador no son visibles públicamente

### Editar Noticia

- Todos los campos son editables
- Cambiar de borrador a publicado asigna la fecha de publicación
- El slug se regenera si cambias el título

### Eliminar Noticia

- Confirmación requerida
- Eliminación permanente

### Visualización Pública

Las noticias publicadas aparecen en:
1. **Página Principal:** Últimas 3 noticias
2. **Página de Blog:** `/blog` - Todas las noticias publicadas
3. **Noticia Individual:** `/blog/slug-de-la-noticia`

---

## 🔒 Seguridad

### Autenticación

- Sistema de sesiones con `express-session`
- Contraseñas hasheadas con `bcryptjs`
- Sesión válida por 24 horas
- Cierre de sesión manual disponible

### Protección de Rutas

Todas las rutas del panel están protegidas con el middleware `requireAuth`:
- Redirige a login si no hay sesión activa
- Verifica la sesión en cada petición

### Subida de Archivos

Configuración de seguridad para uploads:
- **Tipos permitidos:** JPG, JPEG, PNG, GIF, WEBP
- **Tamaño máximo:** 10MB por archivo
- **Ubicación:** `/public/images/uploads/`
- **Nombres únicos:** Timestamp + número aleatorio

### Recomendaciones de Seguridad

1. **Cambiar credenciales por defecto**
2. **Usar HTTPS en producción**
3. **Configurar variables de entorno** (archivo `.env`)
4. **Hacer backups regulares** de las imágenes
5. **Limitar intentos de login** (implementar en producción)
6. **Usar base de datos real** en lugar de arrays en memoria

---

## 🛠️ Solución de Problemas

### No puedo iniciar sesión

**Problema:** Credenciales incorrectas

**Solución:**
1. Verifica que estés usando las credenciales correctas
2. Por defecto: `admin` / `admin123`
3. Si cambiaste las credenciales, verifica el archivo `server.js`

### Las imágenes no se suben

**Problema:** Error al subir archivos

**Soluciones:**
1. Verifica que la carpeta `/public/images/uploads/` exista
2. Verifica permisos de escritura en la carpeta
3. Verifica el tamaño del archivo (máx 10MB)
4. Verifica el formato (solo imágenes)

### Los cambios no se reflejan en el sitio

**Problema:** Caché del navegador

**Solución:**
1. Refresca la página con Ctrl+F5 (Windows) o Cmd+Shift+R (Mac)
2. Limpia la caché del navegador
3. Reinicia el servidor si es necesario

### Error al eliminar elementos

**Problema:** Los datos están en memoria

**Solución:**
- Los datos se pierden al reiniciar el servidor
- Para persistencia, implementa una base de datos (MongoDB, PostgreSQL, etc.)

### El panel no es responsive en móvil

**Problema:** Sidebar no se muestra

**Solución:**
1. Haz clic en el icono de menú (☰) en la esquina superior izquierda
2. El sidebar se deslizará desde la izquierda
3. Haz clic fuera del sidebar para cerrarlo

---

## 📱 Características Adicionales

### Responsive Design
- Totalmente adaptado para móviles y tablets
- Menú hamburguesa en dispositivos pequeños
- Tablas con scroll horizontal en móviles

### Validación de Formularios
- Validación en tiempo real
- Mensajes de error claros
- Prevención de envío con campos vacíos

### Vista Previa de Imágenes
- Vista previa antes de subir
- Muestra imagen actual al editar

### Confirmación de Eliminación
- Modal de confirmación
- Previene eliminaciones accidentales

### Alertas y Notificaciones
- Mensajes de éxito/error
- Auto-ocultado después de 5 segundos

---

## 🚀 Próximas Mejoras

Funcionalidades sugeridas para futuras versiones:

- [ ] Base de datos persistente (MongoDB/PostgreSQL)
- [ ] Sistema de roles y permisos
- [ ] Editor WYSIWYG para noticias
- [ ] Galería de imágenes múltiples por unidad
- [ ] Estadísticas avanzadas y reportes
- [ ] Exportación de datos
- [ ] Sistema de comentarios en blog
- [ ] Integración con CRM
- [ ] Notificaciones por email
- [ ] Historial de cambios
- [ ] Papelera de reciclaje
- [ ] Búsqueda y filtros avanzados

---

## 📞 Soporte

Para problemas o consultas:
- Revisa esta documentación
- Consulta el archivo `README.md` principal
- Revisa los logs del servidor en la consola

---

## 📄 Licencia

Este panel de administración es parte del proyecto Constructora Premium.

---

**Desarrollado con ❤️ por Bob**

*Última actualización: Junio 2026*