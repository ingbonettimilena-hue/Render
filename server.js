const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcryptjs');
const multer = require('multer');
const cookieParser = require('cookie-parser');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Configuración de Multer para subida de archivos
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, 'public/images/uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB
  fileFilter: function (req, file, cb) {
    const allowedTypes = /jpeg|jpg|png|gif|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Solo se permiten imágenes (jpeg, jpg, png, gif, webp)'));
    }
  }
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use(cookieParser());
app.use(session({
  secret: 'constructora-secret-key-2026',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000, // 24 horas
    httpOnly: true
  }
}));

// Usuario administrador (en producción usar base de datos)
const adminUser = {
  username: 'admin',
  password: bcrypt.hashSync('admin123', 10), // Cambiar en producción
  email: 'admin@constructora.com'
};

// Middleware de autenticación
function requireAuth(req, res, next) {
  if (req.session && req.session.isAuthenticated) {
    return next();
  }
  res.redirect('/admin/login');
}

// Datos de ejemplo para las unidades
const unidades = [
  {
    id: 1,
    nombre: 'Departamento 2 Ambientes',
    tipo: '2 Ambientes',
    superficie: '45m²',
    precio: '$85,000',
    estado: 'disponible',
    imagen: '/images/units/unit1.jpg',
    plano: '/images/plans/plan1.jpg'
  },
  {
    id: 2,
    nombre: 'Departamento 3 Ambientes',
    tipo: '3 Ambientes',
    superficie: '65m²',
    precio: '$120,000',
    estado: 'vendido',
    imagen: '/images/units/unit2.jpg',
    plano: '/images/plans/plan2.jpg'
  },
  {
    id: 3,
    nombre: 'Departamento 4 Ambientes',
    tipo: '4 Ambientes',
    superficie: '85m²',
    precio: '$165,000',
    estado: 'disponible',
    imagen: '/images/units/unit3.jpg',
    plano: '/images/plans/plan3.jpg'
  },
  {
    id: 4,
    nombre: 'Penthouse',
    tipo: '5 Ambientes',
    superficie: '120m²',
    precio: '$250,000',
    estado: 'reservado',
    imagen: '/images/units/unit4.jpg',
    plano: '/images/plans/plan4.jpg'
  }
];

// Amenities
const amenities = [
  { nombre: 'Piscina', icono: 'pool', descripcion: 'Piscina climatizada con solárium' },
  { nombre: 'Gimnasio', icono: 'fitness_center', descripcion: 'Gimnasio equipado 24/7' },
  { nombre: 'SUM', icono: 'celebration', descripcion: 'Salón de usos múltiples' },
  { nombre: 'Parrillas', icono: 'outdoor_grill', descripcion: 'Área de parrillas techada' },
  { nombre: 'Seguridad', icono: 'security', descripcion: 'Seguridad 24hs y cámaras' },
  { nombre: 'Cocheras', icono: 'garage', descripcion: 'Cocheras cubiertas' }
];

// Renders
const renders = [
  { titulo: 'Vista Exterior', imagen: '/images/renders/render1.jpg' },
  { titulo: 'Hall de Entrada', imagen: '/images/renders/render2.jpg' },
  { titulo: 'Área de Piscina', imagen: '/images/renders/render3.jpg' },
  { titulo: 'Vista Nocturna', imagen: '/images/renders/render4.jpg' }
];

// Fotos de avances
const avances = [
  { fecha: '2026-01', descripcion: 'Inicio de obra', imagen: '/images/progress/progress1.jpg' },
  { fecha: '2026-03', descripcion: 'Estructura primer piso', imagen: '/images/progress/progress2.jpg' },
  { fecha: '2026-05', descripcion: 'Estructura completa', imagen: '/images/progress/progress3.jpg' },
  { fecha: '2026-06', descripcion: 'Avance actual', imagen: '/images/progress/progress4.jpg' }
];
// Tours Virtuales 360°
let toursVirtuales = [
  {
    id: 1,
    titulo: 'Tour Virtual - Departamento Modelo',
    descripcion: 'Recorre virtualmente nuestro departamento modelo de 3 ambientes',
    url: 'https://ejemplo.com/tour360/modelo1',
    imagen: '/images/tours/tour1.jpg',
    activo: true,
    fechaCreacion: new Date('2026-06-01')
  }
];

// Blog de Noticias
let noticiasDB = [
  {
    id: 1,
    titulo: 'Inicio de Obra - Proyecto Premium',
    slug: 'inicio-obra-proyecto-premium',
    contenido: 'Estamos emocionados de anunciar el inicio oficial de nuestro nuevo proyecto. Con más de 20 años de experiencia, comenzamos esta nueva etapa que promete ser nuestro desarrollo más ambicioso hasta la fecha.',
    resumen: 'Comenzamos la construcción de nuestro proyecto más ambicioso',
    imagen: '/images/blog/noticia1.jpg',
    autor: 'Constructora Premium',
    categoria: 'Avances',
    publicado: true,
    fechaPublicacion: new Date('2026-01-15'),
    fechaCreacion: new Date('2026-01-15')
  },
  {
    id: 2,
    titulo: 'Nuevas Amenities Confirmadas',
    slug: 'nuevas-amenities-confirmadas',
    contenido: 'Nos complace confirmar la incorporación de nuevas amenities premium que elevarán la calidad de vida de nuestros residentes. Incluyen piscina climatizada, gimnasio de última generación y espacios verdes.',
    resumen: 'Sumamos más comodidades para tu bienestar',
    imagen: '/images/blog/noticia2.jpg',
    autor: 'Constructora Premium',
    categoria: 'Novedades',
    publicado: true,
    fechaPublicacion: new Date('2026-03-20'),
    fechaCreacion: new Date('2026-03-20')
  }
];

// Función para generar slug
function generarSlug(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}


// Calcular porcentaje de ventas
function calcularPorcentajeVentas() {
  const vendidas = unidades.filter(u => u.estado === 'vendido').length;
  const reservadas = unidades.filter(u => u.estado === 'reservado').length;
  const total = unidades.length;
  
  return {
    vendidas,
    reservadas,
    disponibles: total - vendidas - reservadas,
    total,
    porcentajeVendido: Math.round((vendidas / total) * 100),
    porcentajeReservado: Math.round((reservadas / total) * 100),
    porcentajeDisponible: Math.round(((total - vendidas - reservadas) / total) * 100)
  };
}

// ============================================
// RUTAS PÚBLICAS
// ============================================

app.get('/', (req, res) => {
  const estadisticas = calcularPorcentajeVentas();
  const toursActivos = toursVirtuales.filter(t => t.activo);
  const noticiasPublicadas = noticiasDB.filter(n => n.publicado).sort((a, b) => b.fechaPublicacion - a.fechaPublicacion).slice(0, 3);
  
  res.render('index', {
    unidades,
    amenities,
    renders,
    avances,
    estadisticas,
    tours: toursActivos,
    noticias: noticiasPublicadas
  });
});

// Ruta para el blog
app.get('/blog', (req, res) => {
  const noticiasPublicadas = noticiasDB.filter(n => n.publicado).sort((a, b) => b.fechaPublicacion - a.fechaPublicacion);
  res.render('blog', { noticias: noticiasPublicadas });
});

// Ruta para noticia individual
app.get('/blog/:slug', (req, res) => {
  const noticia = noticiasDB.find(n => n.slug === req.params.slug && n.publicado);
  if (!noticia) {
    return res.status(404).send('Noticia no encontrada');
  }
  res.render('noticia', { noticia });
});

// Ruta para enviar formulario de contacto
app.post('/contacto', async (req, res) => {
  const { nombre, email, telefono, mensaje } = req.body;
  
  // Configurar el transportador de correo (ajustar con tus credenciales)
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'tu-email@gmail.com', // Cambiar por tu email
      pass: 'tu-contraseña' // Cambiar por tu contraseña o app password
    }
  });

  const mailOptions = {
    from: email,
    to: 'constructora@ejemplo.com', // Email de la constructora
    subject: `Nuevo contacto de ${nombre}`,
    html: `
      <h2>Nuevo mensaje de contacto</h2>
      <p><strong>Nombre:</strong> ${nombre}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Teléfono:</strong> ${telefono}</p>
      <p><strong>Mensaje:</strong></p>
      <p>${mensaje}</p>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    res.json({ success: true, message: 'Mensaje enviado correctamente' });
  } catch (error) {
    console.error('Error al enviar email:', error);
    res.json({ success: false, message: 'Error al enviar el mensaje' });
  }
});

// API para obtener datos
app.get('/api/unidades', (req, res) => {
  res.json(unidades);
});

app.get('/api/estadisticas', (req, res) => {
  res.json(calcularPorcentajeVentas());
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

// Made with Bob


// ============================================
// RUTAS DEL PANEL DE ADMINISTRACIÓN
// ============================================

// Login
app.get('/admin/login', (req, res) => {
  if (req.session.isAuthenticated) {
    return res.redirect('/admin/dashboard');
  }
  res.render('admin/login', { error: null });
});

app.post('/admin/login', async (req, res) => {
  const { username, password } = req.body;
  
  if (username === adminUser.username && await bcrypt.compare(password, adminUser.password)) {
    req.session.isAuthenticated = true;
    req.session.user = { username: adminUser.username, email: adminUser.email };
    res.redirect('/admin/dashboard');
  } else {
    res.render('admin/login', { error: 'Usuario o contraseña incorrectos' });
  }
});

// Logout
app.get('/admin/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/admin/login');
});

// Dashboard
app.get('/admin/dashboard', requireAuth, (req, res) => {
  const estadisticas = calcularPorcentajeVentas();
  res.render('admin/dashboard', {
    user: req.session.user,
    estadisticas,
    totalUnidades: unidades.length,
    totalTours: toursVirtuales.length,
    totalNoticias: noticiasDB.length
  });
});

// ============================================
// GESTIÓN DE UNIDADES
// ============================================

// Listar unidades
app.get('/admin/unidades', requireAuth, (req, res) => {
  res.render('admin/unidades', { 
    user: req.session.user,
    unidades,
    mensaje: req.query.mensaje
  });
});

// Formulario nueva unidad
app.get('/admin/unidades/nueva', requireAuth, (req, res) => {
  res.render('admin/unidad-form', { 
    user: req.session.user,
    unidad: null,
    accion: 'crear'
  });
});

// Crear unidad
app.post('/admin/unidades/crear', requireAuth, upload.fields([
  { name: 'imagen', maxCount: 1 },
  { name: 'plano', maxCount: 1 }
]), (req, res) => {
  const nuevaUnidad = {
    id: unidades.length > 0 ? Math.max(...unidades.map(u => u.id)) + 1 : 1,
    nombre: req.body.nombre,
    tipo: req.body.tipo,
    superficie: req.body.superficie,
    precio: req.body.precio,
    estado: req.body.estado,
    imagen: req.files.imagen ? `/images/uploads/${req.files.imagen[0].filename}` : '/images/units/default.jpg',
    plano: req.files.plano ? `/images/uploads/${req.files.plano[0].filename}` : '/images/plans/default.jpg'
  };
  
  unidades.push(nuevaUnidad);
  res.redirect('/admin/unidades?mensaje=Unidad creada exitosamente');
});

// Formulario editar unidad
app.get('/admin/unidades/editar/:id', requireAuth, (req, res) => {
  const unidad = unidades.find(u => u.id === parseInt(req.params.id));
  if (!unidad) {
    return res.redirect('/admin/unidades?mensaje=Unidad no encontrada');
  }
  res.render('admin/unidad-form', { 
    user: req.session.user,
    unidad,
    accion: 'editar'
  });
});

// Actualizar unidad
app.post('/admin/unidades/editar/:id', requireAuth, upload.fields([
  { name: 'imagen', maxCount: 1 },
  { name: 'plano', maxCount: 1 }
]), (req, res) => {
  const index = unidades.findIndex(u => u.id === parseInt(req.params.id));
  if (index === -1) {
    return res.redirect('/admin/unidades?mensaje=Unidad no encontrada');
  }
  
  unidades[index] = {
    ...unidades[index],
    nombre: req.body.nombre,
    tipo: req.body.tipo,
    superficie: req.body.superficie,
    precio: req.body.precio,
    estado: req.body.estado,
    imagen: req.files.imagen ? `/images/uploads/${req.files.imagen[0].filename}` : unidades[index].imagen,
    plano: req.files.plano ? `/images/uploads/${req.files.plano[0].filename}` : unidades[index].plano
  };
  
  res.redirect('/admin/unidades?mensaje=Unidad actualizada exitosamente');
});

// Eliminar unidad
app.post('/admin/unidades/eliminar/:id', requireAuth, (req, res) => {
  const index = unidades.findIndex(u => u.id === parseInt(req.params.id));
  if (index !== -1) {
    unidades.splice(index, 1);
  }
  res.redirect('/admin/unidades?mensaje=Unidad eliminada exitosamente');
});

// ============================================
// GESTIÓN DE TOURS VIRTUALES 360°
// ============================================

// Listar tours
app.get('/admin/tours', requireAuth, (req, res) => {
  res.render('admin/tours', { 
    user: req.session.user,
    tours: toursVirtuales,
    mensaje: req.query.mensaje
  });
});

// Formulario nuevo tour
app.get('/admin/tours/nuevo', requireAuth, (req, res) => {
  res.render('admin/tour-form', { 
    user: req.session.user,
    tour: null,
    accion: 'crear'
  });
});

// Crear tour
app.post('/admin/tours/crear', requireAuth, upload.single('imagen'), (req, res) => {
  const nuevoTour = {
    id: toursVirtuales.length > 0 ? Math.max(...toursVirtuales.map(t => t.id)) + 1 : 1,
    titulo: req.body.titulo,
    descripcion: req.body.descripcion,
    url: req.body.url,
    imagen: req.file ? `/images/uploads/${req.file.filename}` : '/images/tours/default.jpg',
    activo: req.body.activo === 'true',
    fechaCreacion: new Date()
  };
  
  toursVirtuales.push(nuevoTour);
  res.redirect('/admin/tours?mensaje=Tour creado exitosamente');
});

// Formulario editar tour
app.get('/admin/tours/editar/:id', requireAuth, (req, res) => {
  const tour = toursVirtuales.find(t => t.id === parseInt(req.params.id));
  if (!tour) {
    return res.redirect('/admin/tours?mensaje=Tour no encontrado');
  }
  res.render('admin/tour-form', { 
    user: req.session.user,
    tour,
    accion: 'editar'
  });
});

// Actualizar tour
app.post('/admin/tours/editar/:id', requireAuth, upload.single('imagen'), (req, res) => {
  const index = toursVirtuales.findIndex(t => t.id === parseInt(req.params.id));
  if (index === -1) {
    return res.redirect('/admin/tours?mensaje=Tour no encontrado');
  }
  
  toursVirtuales[index] = {
    ...toursVirtuales[index],
    titulo: req.body.titulo,
    descripcion: req.body.descripcion,
    url: req.body.url,
    imagen: req.file ? `/images/uploads/${req.file.filename}` : toursVirtuales[index].imagen,
    activo: req.body.activo === 'true'
  };
  
  res.redirect('/admin/tours?mensaje=Tour actualizado exitosamente');
});

// Eliminar tour
app.post('/admin/tours/eliminar/:id', requireAuth, (req, res) => {
  const index = toursVirtuales.findIndex(t => t.id === parseInt(req.params.id));
  if (index !== -1) {
    toursVirtuales.splice(index, 1);
  }
  res.redirect('/admin/tours?mensaje=Tour eliminado exitosamente');
});

// ============================================
// GESTIÓN DE BLOG DE NOTICIAS
// ============================================

// Listar noticias
app.get('/admin/noticias', requireAuth, (req, res) => {
  const noticiasOrdenadas = noticiasDB.sort((a, b) => b.fechaCreacion - a.fechaCreacion);
  res.render('admin/noticias', { 
    user: req.session.user,
    noticias: noticiasOrdenadas,
    mensaje: req.query.mensaje
  });
});

// Formulario nueva noticia
app.get('/admin/noticias/nueva', requireAuth, (req, res) => {
  res.render('admin/noticia-form', { 
    user: req.session.user,
    noticia: null,
    accion: 'crear'
  });
});

// Crear noticia
app.post('/admin/noticias/crear', requireAuth, upload.single('imagen'), (req, res) => {
  const slug = generarSlug(req.body.titulo);
  const nuevaNoticia = {
    id: noticiasDB.length > 0 ? Math.max(...noticiasDB.map(n => n.id)) + 1 : 1,
    titulo: req.body.titulo,
    slug: slug,
    contenido: req.body.contenido,
    resumen: req.body.resumen,
    imagen: req.file ? `/images/uploads/${req.file.filename}` : '/images/blog/default.jpg',
    autor: req.body.autor || req.session.user.username,
    categoria: req.body.categoria,
    publicado: req.body.publicado === 'true',
    fechaPublicacion: req.body.publicado === 'true' ? new Date() : null,
    fechaCreacion: new Date()
  };
  
  noticiasDB.push(nuevaNoticia);
  res.redirect('/admin/noticias?mensaje=Noticia creada exitosamente');
});

// Formulario editar noticia
app.get('/admin/noticias/editar/:id', requireAuth, (req, res) => {
  const noticia = noticiasDB.find(n => n.id === parseInt(req.params.id));
  if (!noticia) {
    return res.redirect('/admin/noticias?mensaje=Noticia no encontrada');
  }
  res.render('admin/noticia-form', { 
    user: req.session.user,
    noticia,
    accion: 'editar'
  });
});

// Actualizar noticia
app.post('/admin/noticias/editar/:id', requireAuth, upload.single('imagen'), (req, res) => {
  const index = noticiasDB.findIndex(n => n.id === parseInt(req.params.id));
  if (index === -1) {
    return res.redirect('/admin/noticias?mensaje=Noticia no encontrada');
  }
  
  const slug = generarSlug(req.body.titulo);
  const publicadoAntes = noticiasDB[index].publicado;
  const publicadoAhora = req.body.publicado === 'true';
  
  noticiasDB[index] = {
    ...noticiasDB[index],
    titulo: req.body.titulo,
    slug: slug,
    contenido: req.body.contenido,
    resumen: req.body.resumen,
    imagen: req.file ? `/images/uploads/${req.file.filename}` : noticiasDB[index].imagen,
    autor: req.body.autor,
    categoria: req.body.categoria,
    publicado: publicadoAhora,
    fechaPublicacion: (!publicadoAntes && publicadoAhora) ? new Date() : noticiasDB[index].fechaPublicacion
  };
  
  res.redirect('/admin/noticias?mensaje=Noticia actualizada exitosamente');
});

// Eliminar noticia
app.post('/admin/noticias/eliminar/:id', requireAuth, (req, res) => {
  const index = noticiasDB.findIndex(n => n.id === parseInt(req.params.id));
  if (index !== -1) {
    noticiasDB.splice(index, 1);
  }
  res.redirect('/admin/noticias?mensaje=Noticia eliminada exitosamente');
});
