# 🚀 Inicio Rápido - Constructora Premium

## Pasos para Ejecutar el Proyecto

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Iniciar el Servidor
```bash
npm start
```

O en modo desarrollo (con auto-reload):
```bash
npm run dev
```

### 3. Abrir en el Navegador
Visita: **http://localhost:3000**

---

## ✅ Checklist Antes de Usar en Producción

### Configuración Básica
- [ ] Reemplazar imágenes placeholder con imágenes reales
- [ ] Actualizar información de la empresa en `server.js`
- [ ] Modificar datos de unidades según tu proyecto
- [ ] Personalizar amenities del edificio
- [ ] Actualizar ubicación en el mapa de Google Maps

### Configuración de Email
- [ ] Configurar credenciales de email en `server.js` (líneas 107-108)
- [ ] Para Gmail: Crear contraseña de aplicación
- [ ] Probar el formulario de contacto

### Personalización Visual
- [ ] Cambiar colores en `public/css/styles.css` (variables CSS)
- [ ] Actualizar nombre de la empresa en toda la página
- [ ] Modificar textos descriptivos
- [ ] Agregar logo de la empresa

### Contenido
- [ ] Agregar fotos de unidades en `public/images/units/`
- [ ] Agregar planos en `public/images/plans/`
- [ ] Agregar renders en `public/images/renders/`
- [ ] Agregar fotos de avances en `public/images/progress/`

---

## 📁 Estructura de Archivos Importantes

```
Render/
├── server.js              ← Configuración del servidor y datos
├── package.json           ← Dependencias
├── views/
│   └── index.ejs         ← Página principal (HTML)
├── public/
│   ├── css/
│   │   └── styles.css    ← Estilos
│   ├── js/
│   │   └── main.js       ← JavaScript
│   └── images/           ← Todas las imágenes
└── README.md             ← Documentación completa
```

---

## 🎨 Personalización Rápida

### Cambiar Colores
Edita `public/css/styles.css` líneas 8-18:
```css
:root {
    --primary-color: #2c3e50;    /* Color principal */
    --secondary-color: #3498db;  /* Color secundario */
    --accent-color: #e74c3c;     /* Color de acento */
}
```

### Modificar Unidades
Edita `server.js` líneas 18-51:
```javascript
const unidades = [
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
];
```

### Actualizar Mapa
Edita `views/index.ejs` línea 254:
1. Ve a Google Maps
2. Busca tu ubicación
3. Clic en "Compartir" → "Insertar un mapa"
4. Copia el código iframe y reemplázalo

---

## 🔧 Solución de Problemas

### El servidor no inicia
- Verifica que Node.js esté instalado: `node --version`
- Verifica que las dependencias estén instaladas: `npm install`
- Revisa que el puerto 3000 no esté en uso

### Las imágenes no se muestran
- Verifica que las rutas en `server.js` coincidan con los archivos
- Asegúrate de que las imágenes estén en las carpetas correctas
- Las imágenes usan placeholders por defecto (via.placeholder.com)

### El formulario de contacto no funciona
- Configura las credenciales de email en `server.js`
- Para Gmail, usa una contraseña de aplicación
- Verifica la consola del servidor para errores

---

## 📱 Características Principales

✅ **Responsive Design** - Se adapta a móviles, tablets y desktop
✅ **Gestión de Unidades** - Muestra disponibles, vendidas y reservadas
✅ **Estadísticas en Tiempo Real** - Porcentaje de ventas actualizado
✅ **Galería Interactiva** - Renders y fotos de avances con zoom
✅ **Formulario de Contacto** - Envío de emails funcional
✅ **Mapa Integrado** - Ubicación con Google Maps
✅ **Animaciones Suaves** - Experiencia de usuario moderna

---

## 🌐 Despliegue

### Heroku
```bash
heroku create mi-constructora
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

---

## 📞 Soporte

Si tienes problemas:
1. Revisa la consola del navegador (F12)
2. Revisa la terminal del servidor
3. Consulta el README.md completo
4. Verifica que todas las rutas de archivos sean correctas

---

## 🎯 Próximos Pasos

1. **Personaliza el contenido** con tu información
2. **Agrega tus imágenes** reales del proyecto
3. **Configura el email** para el formulario de contacto
4. **Prueba en diferentes dispositivos** (móvil, tablet, desktop)
5. **Despliega en producción** cuando esté listo

---

**¡Tu sitio web está listo para usar!** 🎉

Visita http://localhost:3000 para verlo en acción.