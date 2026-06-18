const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de EJS como motor de plantillas
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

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

// Rutas
app.get('/', (req, res) => {
  const estadisticas = calcularPorcentajeVentas();
  res.render('index', {
    unidades,
    amenities,
    renders,
    avances,
    estadisticas
  });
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
