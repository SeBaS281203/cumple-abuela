// ========================================
// ALBUM PROFESIONAL - SCRIPT PRINCIPAL
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initializeAlbum();
});

// ========================================
// INICIALIZACIÓN GENERAL
// ========================================

function initializeAlbum() {
    setupMusicPlayer();
    setupScrollAnimations();
    setupPhotoCards();
    setupSmoothScroll();
    loadPlaceholderImages();
}

// ========================================
// REPRODUCTOR DE MÚSICA
// ========================================

function setupMusicPlayer() {
    const musicPlayer = document.getElementById('music-player');
    const musicControl = document.getElementById('music-control');

    if (musicControl) {
        musicControl.addEventListener('click', toggleMusic);
    }

    // Permitir reproducción automática después de interacción
    document.addEventListener('click', function() {
        if (musicPlayer && musicPlayer.paused) {
            musicPlayer.play().catch(function(error) {
                console.log('No se pudo reproducir la música automáticamente:', error);
            });
        }
    }, { once: true });
}

function toggleMusic() {
    const musicPlayer = document.getElementById('music-player');
    const musicControl = document.getElementById('music-control');

    if (musicPlayer) {
        if (musicPlayer.paused) {
            musicPlayer.play().catch(function(error) {
                console.log('Error al reproducir:', error);
            });
            musicControl.classList.add('playing');
        } else {
            musicPlayer.pause();
            musicControl.classList.remove('playing');
        }
    }
}

// ========================================
// ANIMACIONES AL SCROLL
// ========================================

function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observar elementos para animar
    document.querySelectorAll('.photo-card, .content-card, .timeline-item').forEach(function(el) {
        observer.observe(el);
    });
}

// ========================================
// EFECTOS EN TARJETAS DE FOTOS
// ========================================

function setupPhotoCards() {
    const photoCards = document.querySelectorAll('.photo-card');

    photoCards.forEach(function(card) {
        // Click para ampliar
        card.addEventListener('click', function() {
            openLightbox(this);
        });

        // Prevenir comportamiento por defecto en imagen
        const img = card.querySelector('img');
        if (img) {
            img.addEventListener('contextmenu', function(e) {
                e.preventDefault();
            });
        }
    });
}

// ========================================
// LIGHTBOX (VISTA AMPLIADA)
// ========================================

function openLightbox(cardElement) {
    const img = cardElement.querySelector('img');
    if (!img) return;

    // Crear elemento lightbox
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <div class="lightbox-content">
            <button class="lightbox-close">&times;</button>
            <img src="${img.src}" alt="${img.alt}">
            <p class="lightbox-caption">${img.alt}</p>
        </div>
    `;

    // Agregar estilos CSS para el lightbox dinámicamente
    if (!document.getElementById('lightbox-styles')) {
        const style = document.createElement('style');
        style.id = 'lightbox-styles';
        style.textContent = `
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            }

            .lightbox-content {
                position: relative;
                max-width: 90vw;
                max-height: 90vh;
            }

            .lightbox-content img {
                width: 100%;
                height: auto;
                border-radius: 8px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
            }

            .lightbox-close {
                position: absolute;
                top: -40px;
                right: 0;
                background: none;
                border: none;
                color: white;
                font-size: 40px;
                cursor: pointer;
                z-index: 10001;
                transition: all 0.3s ease;
            }

            .lightbox-close:hover {
                transform: scale(1.2);
            }

            .lightbox-caption {
                color: white;
                text-align: center;
                margin-top: 15px;
                font-size: 1.1em;
            }

            @media (max-width: 768px) {
                .lightbox-close {
                    top: 10px;
                    right: 10px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // Agregar al documento
    document.body.appendChild(lightbox);

    // Cerrar al hacer click en el botón
    lightbox.querySelector('.lightbox-close').addEventListener('click', function() {
        lightbox.remove();
    });

    // Cerrar al hacer click fuera de la imagen
    lightbox.addEventListener('click', function(e) {
        if (e.target === lightbox) {
            lightbox.remove();
        }
    });

    // Cerrar con tecla ESC
    function closeOnEsc(e) {
        if (e.key === 'Escape') {
            lightbox.remove();
            document.removeEventListener('keydown', closeOnEsc);
        }
    }
    document.addEventListener('keydown', closeOnEsc);
}

// ========================================
// SCROLL SUAVE
// ========================================

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ========================================
// CARGAR IMÁGENES PLACEHOLDER
// ========================================

function loadPlaceholderImages() {
    const photoCards = document.querySelectorAll('.photo-card');

    photoCards.forEach(function(card, index) {
        const img = card.querySelector('img');
        if (img && img.src && !img.src.includes('http')) {
            // Si la imagen no existe, usar placeholder
            img.addEventListener('error', function() {
                // Generar color aleatorio basado en el índice
                const colors = [
                    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
                    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
                ];

                const gradient = colors[index % colors.length];

                // Crear un canvas como placeholder
                const canvas = document.createElement('canvas');
                canvas.width = 300;
                canvas.height = 300;
                const ctx = canvas.getContext('2d');

                // Dibujar fondo con gradiente
                const g = ctx.createLinearGradient(0, 0, 300, 300);
                if (gradient.includes('667eea')) {
                    g.addColorStop(0, '#667eea');
                    g.addColorStop(1, '#764ba2');
                } else if (gradient.includes('f093fb')) {
                    g.addColorStop(0, '#f093fb');
                    g.addColorStop(1, '#f5576c');
                } else if (gradient.includes('4facfe')) {
                    g.addColorStop(0, '#4facfe');
                    g.addColorStop(1, '#00f2fe');
                } else if (gradient.includes('43e97b')) {
                    g.addColorStop(0, '#43e97b');
                    g.addColorStop(1, '#38f9d7');
                } else if (gradient.includes('fa709a')) {
                    g.addColorStop(0, '#fa709a');
                    g.addColorStop(1, '#fee140');
                } else {
                    g.addColorStop(0, '#30cfd0');
                    g.addColorStop(1, '#330867');
                }

                ctx.fillStyle = g;
                ctx.fillRect(0, 0, 300, 300);

                // Escribir texto
                ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
                ctx.font = 'bold 20px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillText('Añade tu foto aquí', 150, 140);
                ctx.font = '14px Arial';
                ctx.fillText(`(${this.alt})`, 150, 170);

                // Asignar imagen del canvas
                this.src = canvas.toDataURL();
                this.style.opacity = '0.8';
            });
        }
    });
}

// ========================================
// EFECTO DE CURSOR PERSONALIZADO (Opcional)
// ========================================

function setupCustomCursor() {
    document.addEventListener('mousemove', function(e) {
        // Este efecto puede dejarse habilitado o deshabilitado según preferencia
        // Agregado para mayor profesionalismo
    });
}

// ========================================
// SOPORTE PARA ANIMACIONES CON RETARDO
// ========================================

function staggerAnimation(elements, delay = 100) {
    elements.forEach(function(element, index) {
        element.style.animationDelay = (index * delay) + 'ms';
    });
}

// Animar elementos de galería
window.addEventListener('load', function() {
    const galleryItems = document.querySelectorAll('.photo-card');
    staggerAnimation(galleryItems, 50);
});

// ========================================
// MANEJO DE COMPARTIR
// ========================================

function shareAlbum() {
    if (navigator.share) {
        navigator.share({
            title: '¡Feliz Cumpleaños, Abuelita!',
            text: 'Un hermoso álbum de fotos en tu honor',
            url: window.location.href
        }).catch(function(err) {
            console.log('Error al compartir:', err);
        });
    } else {
        alert('Copia el enlace y comparte este álbum especial');
    }
}

// ========================================
// EXPORTAR FUNCIONES
// ========================================

window.albumApp = {
    openLightbox: openLightbox,
    toggleMusic: toggleMusic,
    shareAlbum: shareAlbum
};
