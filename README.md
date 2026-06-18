# Sitio Web Constructora Premium

Sitio web profesional para empresa constructora desarrollado con Node.js y Express. Incluye gestión de unidades en venta, visualización de avances de obra, amenities, renders, tours virtuales 360°, blog de noticias y un completo panel de administración.

## 🚀 Características

### Frontend Público
- ✅ Diseño moderno y responsive
- ✅ Gestión de unidades en venta con estados (disponible, vendido, reservado)
- ✅ Visualización de porcentaje de ventas con gráficos
- ✅ Galería de renders del proyecto
- ✅ Timeline de avances de obra con fotos
- ✅ Sección de amenities con iconos
- ✅ Tours virtuales 360° integrados
- ✅ Blog de noticias con categorías
- ✅ Mapa de ubicación integrado
- ✅ Formulario de contacto funcional
- ✅ Navegación suave y animaciones
- ✅ Optimizado para dispositivos móviles

### Panel de Administración
- ✅ Sistema de autenticación seguro
- ✅ Dashboard con estadísticas en tiempo real
- ✅ CRUD completo de unidades
- ✅ Gestión de tours virtuales 360°
- ✅ Sistema de blog con editor
- ✅ Subida de imágenes con validación
- ✅ Interfaz intuitiva y moderna
- ✅ Responsive para gestión desde cualquier dispositivo

## 📋 Requisitos Previos

- Node.js (versión 14 o superior)
- npm (incluido con Node.js)

## 🔧 Instalación

1. Clona o descarga este repositorio

2. Instala las dependencias:
```bash
npm install
```

3. Configura el email para el formulario de contacto:
   - Abre el archivo `server.js`
   - En la línea 107-108, reemplaza con tus credenciales de email:
   ```javascript
   user: 'tu-email@gmail.com',
   pass: 'tu-contraseña-de-aplicación'
   ```
   
   **Nota:** Para Gmail, necesitas crear una "Contraseña de aplicación":
   - Ve a tu cuenta de Google
   - Seguridad → Verificación en dos pasos
   - Contraseñas de aplicaciones
   - Genera una nueva contraseña para "Correo"

## 🎯 Uso

### Modo Desarrollo (con auto-reload):
```bash
npm run dev
```

### Modo Producción:
```bash
npm start
```

El servidor se iniciará en `http://localhost:3000`

## 📁 Estructura del Proyecto

```
constructora-website/
├── public/                 # Archivos estáticos
│   ├── css/
│   │   └── styles.css     # Estilos principales
│   ├── js/
│   │   └── main.js        # JavaScript del cliente
│   └── images/            # Imágenes del proyecto
│       ├── units/         # Fotos de unidades
│       ├── plans/         # Planos de unidades
│       ├── renders/       # Renders del proyecto
│       └── progress/      # Fotos de avances
├── views/
│   └── index.ejs          # Plantilla principal
├── server.js              # Servidor Express
├── package.json           # Dependencias
└── README.md             # Este archivo
```

## 🖼️ Agregar Imágenes

Para personalizar el sitio con tus propias imágenes:

1. **Unidades**: Coloca las imágenes en `public/images/units/`
2. **Planos**: Coloca los planos en `public/images/plans/`
3. **Renders**: Coloca los renders en `public/images/renders/`
4. **Avances**: Coloca las fotos de obra en `public/images/progress/`

Luego actualiza las rutas en `server.js` (líneas 18-75)

## ⚙️ Personalización

### Modificar Unidades

Edita el array `unidades` en `server.js` (líneas 18-51):

```javascript
{
  id: 1,
  nombre: 'Departamento 2 Ambientes',
  tipo: '2 Ambientes',
  superficie: '45m²',
  precio: '$85,000',
  estado: 'disponible', // disponible, vendido, reservado
  imagen: '/images/units/unit1.jpg',
  plano: '/images/plans/plan1.jpg'
}
```

### Modificar Amenities

Edita el array `amenities` en `server.js` (líneas 54-61):

```javascript
{
  nombre: 'Piscina',
  icono: 'pool', // Iconos de Material Icons
  descripcion: 'Piscina climatizada con solárium'
}
```

### Modificar Ubicación

Actualiza el iframe del mapa en `views/index.ejs` (línea 254):
- Ve a Google Maps
- Busca tu ubicación
- Clic en "Compartir" → "Insertar un mapa"
- Copia el código iframe

### Cambiar Colores

Modifica las variables CSS en `public/css/styles.css` (líneas 8-18):

```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #3498db;
    --accent-color: #e74c3c;
    /* ... más colores */
}
```

## 📱 Secciones del Sitio

1. **Hero**: Imagen principal con llamado a la acción
2. **Sobre Nosotros**: Información de la empresa
3. **Estadísticas**: Porcentaje de ventas en tiempo real
4. **Unidades**: Catálogo de propiedades disponibles
5. **Amenities**: Comodidades del edificio
6. **Renders**: Galería de visualizaciones 3D
7. **Avances**: Timeline con fotos del progreso de obra
8. **Ubicación**: Mapa y puntos de interés
9. **Contacto**: Formulario funcional

## 🔌 API Endpoints

- `GET /` - Página principal
- `POST /contacto` - Enviar formulario de contacto
- `GET /api/unidades` - Obtener lista de unidades (JSON)
- `GET /api/estadisticas` - Obtener estadísticas de ventas (JSON)

## 🎨 Tecnologías Utilizadas

- **Backend**: Node.js, Express
- **Template Engine**: EJS
- **Estilos**: CSS3 con variables y Grid/Flexbox
- **JavaScript**: Vanilla JS (ES6+)
- **Iconos**: Material Icons
- **Fuentes**: Google Fonts (Poppins)
- **Email**: Nodemailer

## 📧 Configuración del Email

El formulario de contacto usa Nodemailer. Servicios soportados:
- Gmail
- Outlook
- Yahoo
- Servicios SMTP personalizados

Para otros servicios, modifica la configuración en `server.js`:

```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.tuservidor.com',
  port: 587,
  secure: false,
  auth: {
    user: 'tu-email',
    pass: 'tu-contraseña'
  }
});
```

## 🚀 Despliegue

### Heroku
```bash
heroku create nombre-app
git push heroku main
```

### Vercel
```bash
vercel
```

### Railway
```bash
railway login
railway init
railway up
```

## 📝 Notas Importantes

- Las imágenes de ejemplo usan placeholders. Reemplázalas con tus propias imágenes.
- Configura las credenciales de email antes de usar el formulario de contacto.
- El mapa de Google Maps puede requerir una API key para producción.
- Asegúrate de tener todas las imágenes en las carpetas correctas.

## 🤝 Soporte

Para problemas o preguntas:
- Revisa la consola del navegador para errores de JavaScript
- Revisa la terminal para errores del servidor
- Verifica que todas las rutas de imágenes sean correctas

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia ISC.

## 🔐 Panel de Administración

### Acceso
```
URL: http://localhost:3000/admin/login
Usuario: admin
Contraseña: admin123
```

> ⚠️ **IMPORTANTE:** Cambia estas credenciales en producción.

### Funcionalidades

#### 📊 Dashboard
- Estadísticas en tiempo real de ventas
- Gráficos de porcentaje de unidades
- Accesos rápidos a funciones principales
- Resumen de contenido

#### 🏠 Gestión de Unidades
- Crear, editar y eliminar unidades
- Subida de imágenes y planos
- Control de estados (disponible, vendido, reservado)
- Vista previa de imágenes

#### 🌐 Tours Virtuales 360°
- Agregar tours de plataformas como Matterport, Kuula, etc.
- Activar/desactivar tours
- Gestión de imágenes de portada
- Integración automática en el sitio público

#### 📰 Blog de Noticias
- Editor de noticias con categorías
- Sistema de borradores y publicación
- Generación automática de slugs
- Gestión de imágenes destacadas
- Vista pública en `/blog`

### Documentación Completa

Para más detalles sobre el uso del panel de administración, consulta:
- **[PANEL_ADMIN.md](PANEL_ADMIN.md)** - Documentación completa del panel

## 📁 Estructura del Proyecto Actualizada

```
constructora-website/
├── public/
│   ├── css/
│   │   ├── styles.css          # Estilos del sitio público
│   │   └── admin.css           # Estilos del panel admin
│   ├── js/
│   │   ├── main.js             # JavaScript del sitio público
│   │   └── admin.js            # JavaScript del panel admin
│   └── images/
│       ├── units/              # Fotos de unidades
│       ├── plans/              # Planos de unidades
│       ├── renders/            # Renders del proyecto
│       ├── progress/           # Fotos de avances
│       ├── tours/              # Imágenes de tours 360°
│       ├── blog/               # Imágenes del blog
│       └── uploads/            # Imágenes subidas desde admin
├── views/
│   ├── index.ejs               # Página principal
│   ├── blog.ejs                # Lista de noticias
│   ├── noticia.ejs             # Noticia individual
│   └── admin/                  # Vistas del panel admin
│       ├── login.ejs
│       ├── dashboard.ejs
│       ├── unidades.ejs
│       ├── unidad-form.ejs
│       ├── tours.ejs
│       ├── tour-form.ejs
│       ├── noticias.ejs
│       ├── noticia-form.ejs
│       └── partials/
│           ├── sidebar.ejs
│           └── header.ejs
├── server.js                   # Servidor Express con todas las rutas
├── package.json
├── README.md                   # Este archivo
├── PANEL_ADMIN.md             # Documentación del panel admin
└── .env.example               # Variables de entorno

```

## 🆕 Nuevas Rutas

### Rutas Públicas
- `GET /` - Página principal
- `GET /blog` - Lista de noticias
- `GET /blog/:slug` - Noticia individual
- `POST /contacto` - Enviar formulario de contacto

### Rutas del Panel Admin
- `GET /admin/login` - Página de login
- `POST /admin/login` - Procesar login
- `GET /admin/logout` - Cerrar sesión
- `GET /admin/dashboard` - Dashboard principal
- `GET /admin/unidades` - Listar unidades
- `GET /admin/unidades/nueva` - Formulario nueva unidad
- `POST /admin/unidades/crear` - Crear unidad
- `GET /admin/unidades/editar/:id` - Formulario editar unidad
- `POST /admin/unidades/editar/:id` - Actualizar unidad
- `POST /admin/unidades/eliminar/:id` - Eliminar unidad
- `GET /admin/tours` - Listar tours 360°
- `GET /admin/tours/nuevo` - Formulario nuevo tour
- `POST /admin/tours/crear` - Crear tour
- `GET /admin/tours/editar/:id` - Formulario editar tour
- `POST /admin/tours/editar/:id` - Actualizar tour
- `POST /admin/tours/eliminar/:id` - Eliminar tour
- `GET /admin/noticias` - Listar noticias
- `GET /admin/noticias/nueva` - Formulario nueva noticia
- `POST /admin/noticias/crear` - Crear noticia
- `GET /admin/noticias/editar/:id` - Formulario editar noticia
- `POST /admin/noticias/editar/:id` - Actualizar noticia
- `POST /admin/noticias/eliminar/:id` - Eliminar noticia

## 🔒 Seguridad

- Autenticación con sesiones (`express-session`)
- Contraseñas hasheadas con `bcryptjs`
- Protección de rutas con middleware
- Validación de archivos subidos
- Límite de tamaño de archivos (10MB)
- Solo imágenes permitidas (JPG, PNG, GIF, WEBP)

## ✨ Mejoras Futuras

- [ ] Base de datos persistente (MongoDB/PostgreSQL)
- [ ] Sistema de roles y permisos múltiples
- [ ] Editor WYSIWYG para el blog
- [ ] Sistema de reservas online
- [ ] Chat en vivo
- [ ] Integración con CRM
- [ ] Calculadora de hipotecas
- [ ] Multiidioma
- [ ] Notificaciones por email
- [ ] Estadísticas avanzadas

---

**Desarrollado con ❤️ por Bob para Constructora Premium**