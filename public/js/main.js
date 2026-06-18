// Navegación móvil
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Scroll suave
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Navbar transparente al hacer scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
    } else {
        navbar.style.background = '#ffffff';
    }
});

// Animación de aparición al hacer scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Aplicar animación a las tarjetas
document.querySelectorAll('.unidad-card, .amenity-card, .render-card, .stat-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Galería de imágenes
let currentGalleryIndex = 0;
let currentGalleryType = '';
let galleryImages = [];

function openGallery(index, type) {
    currentGalleryIndex = index;
    currentGalleryType = type;
    
    // Obtener las imágenes según el tipo
    if (type === 'renders') {
        const renderCards = document.querySelectorAll('.render-card img');
        galleryImages = Array.from(renderCards).map(img => img.src);
    } else if (type === 'avances') {
        const avanceImages = document.querySelectorAll('.timeline-image img');
        galleryImages = Array.from(avanceImages).map(img => img.src);
    }
    
    showGalleryImage(currentGalleryIndex);
    
    const modal = document.getElementById('galleryModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function showGalleryImage(index) {
    const modalImage = document.getElementById('modalImage');
    modalImage.src = galleryImages[index];
}

function closeGallery() {
    const modal = document.getElementById('galleryModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

function nextImage() {
    currentGalleryIndex = (currentGalleryIndex + 1) % galleryImages.length;
    showGalleryImage(currentGalleryIndex);
}

function prevImage() {
    currentGalleryIndex = (currentGalleryIndex - 1 + galleryImages.length) % galleryImages.length;
    showGalleryImage(currentGalleryIndex);
}

// Event listeners para la galería
document.querySelector('.close-modal').addEventListener('click', closeGallery);
document.querySelector('.modal-next').addEventListener('click', nextImage);
document.querySelector('.modal-prev').addEventListener('click', prevImage);

// Cerrar modal al hacer clic fuera de la imagen
document.getElementById('galleryModal').addEventListener('click', (e) => {
    if (e.target.id === 'galleryModal') {
        closeGallery();
    }
});

// Navegación con teclado en la galería
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('galleryModal');
    if (modal.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeGallery();
        } else if (e.key === 'ArrowRight') {
            nextImage();
        } else if (e.key === 'ArrowLeft') {
            prevImage();
        }
    }
});

// Ver plano de unidad
function verPlano(planoUrl) {
    openGallery(0, 'plano');
    galleryImages = [planoUrl];
    showGalleryImage(0);
    
    const modal = document.getElementById('galleryModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Formulario de contacto
const formContacto = document.getElementById('formContacto');
const mensajeRespuesta = document.getElementById('mensajeRespuesta');

formContacto.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(formContacto);
    const data = {
        nombre: formData.get('nombre'),
        email: formData.get('email'),
        telefono: formData.get('telefono'),
        mensaje: formData.get('mensaje')
    };
    
    try {
        const response = await fetch('/contacto', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        
        const result = await response.json();
        
        mensajeRespuesta.className = 'mensaje-respuesta';
        
        if (result.success) {
            mensajeRespuesta.classList.add('success');
            mensajeRespuesta.textContent = '¡Mensaje enviado correctamente! Nos pondremos en contacto contigo pronto.';
            formContacto.reset();
        } else {
            mensajeRespuesta.classList.add('error');
            mensajeRespuesta.textContent = 'Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.';
        }
        
        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            mensajeRespuesta.style.display = 'none';
        }, 5000);
        
    } catch (error) {
        console.error('Error:', error);
        mensajeRespuesta.className = 'mensaje-respuesta error';
        mensajeRespuesta.textContent = 'Hubo un error al enviar el mensaje. Por favor, intenta nuevamente.';
    }
});

// Animación de contador para estadísticas
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = Math.round(target) + '%';
            clearInterval(timer);
        } else {
            element.textContent = Math.round(start) + '%';
        }
    }, 16);
}

// Animar contadores cuando sean visibles
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const h3 = entry.target.querySelector('h3');
            const targetValue = parseInt(h3.textContent);
            animateCounter(h3, targetValue);
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-card').forEach(card => {
    statsObserver.observe(card);
});

// Animación de barra de progreso
const progressObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const fills = entry.target.querySelectorAll('.progress-fill');
            fills.forEach(fill => {
                const width = fill.style.width;
                fill.style.width = '0%';
                setTimeout(() => {
                    fill.style.width = width;
                }, 100);
            });
        }
    });
}, { threshold: 0.5 });

const progressBar = document.querySelector('.progress-bar');
if (progressBar) {
    progressObserver.observe(progressBar);
}

// Filtro de unidades (opcional)
function filtrarUnidades(estado) {
    const unidades = document.querySelectorAll('.unidad-card');
    
    unidades.forEach(unidad => {
        if (estado === 'todas' || unidad.classList.contains(estado)) {
            unidad.style.display = 'block';
        } else {
            unidad.style.display = 'none';
        }
    });
}

// Lazy loading de imágenes
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// Tooltip para información adicional
function createTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: rgba(0,0,0,0.8);
        color: white;
        padding: 8px 12px;
        border-radius: 5px;
        font-size: 14px;
        white-space: nowrap;
        z-index: 1000;
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.3s ease;
    `;
    
    element.addEventListener('mouseenter', (e) => {
        document.body.appendChild(tooltip);
        const rect = element.getBoundingClientRect();
        tooltip.style.top = (rect.top - tooltip.offsetHeight - 10) + 'px';
        tooltip.style.left = (rect.left + rect.width / 2 - tooltip.offsetWidth / 2) + 'px';
        setTimeout(() => tooltip.style.opacity = '1', 10);
    });
    
    element.addEventListener('mouseleave', () => {
        tooltip.style.opacity = '0';
        setTimeout(() => {
            if (tooltip.parentNode) {
                document.body.removeChild(tooltip);
            }
        }, 300);
    });
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    console.log('Sitio web de Constructora Premium cargado correctamente');
    
    // Agregar clase de carga completada
    document.body.classList.add('loaded');
});

// Prevenir errores de imágenes
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        if (!this.dataset.errorHandled) {
            this.dataset.errorHandled = 'true';
            console.log('Error cargando imagen:', this.src);
        }
    });
});

// Made with Bob
