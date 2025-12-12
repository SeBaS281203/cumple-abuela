# 🎂 ¡Feliz Cumpleaños, Abuelita! - Álbum Especial

Un hermoso álbum digital profesional y elegante para celebrar el cumpleaños de tu abuela.

## 📁 Estructura del Proyecto

```
CumpleAbuela/
├── index.html                 # Página principal
├── assets/
│   ├── css/
│   │   └── styles.css        # Estilos profesionales y responsivos
│   ├── js/
│   │   └── script.js         # Funcionalidad interactiva
│   ├── img/
│   │   ├── foto1.jpg         # Aquí van tus fotos
│   │   ├── foto2.jpg
│   │   ├── foto3.jpg
│   │   ├── foto4.jpg
│   │   ├── foto5.jpg
│   │   └── foto6.jpg
│   └── music/
│       └── musica.mp3        # Música de fondo
└── README.md                  # Este archivo

```

## 🚀 Cómo Usar

### 1. Agregar tus Fotos

1. **Coloca tus fotos** en la carpeta `assets/img/`
2. **Renómbra tus fotos** como:
   - `foto1.jpg` (o .png, .webp)
   - `foto2.jpg`
   - `foto3.jpg`
   - `foto4.jpg`
   - `foto5.jpg`
   - `foto6.jpg`

**Recomendaciones:**
- Usa fotos de buena calidad (mínimo 800x800px)
- Formatos soportados: JPG, PNG, WebP
- El álbum mostrará un placeholder bonito si la foto no se carga

### 2. Agregar Música

1. **Coloca tu archivo de música** en `assets/music/` y nómbralo `musica.mp3`
2. **Formatos soportados:** MP3, OGG, WAV
3. **Recomendación:** Una canción relajante y bonita de 3-5 minutos

### 3. Personalizar Mensajes

Puedes editar el `index.html` directamente para cambiar:
- Los mensajes especiales (sección "Mensajes Especiales")
- Las descripciones en la línea de tiempo (sección "Tu Historia")
- Cualquier texto que desees personalizar

### 4. Abrir el Álbum

Simplemente **abre `index.html`** en tu navegador web:
- Haz doble clic en `index.html`
- O arrastra el archivo a tu navegador
- O abre tu navegador y usa Ctrl+O para abrir el archivo

## ✨ Características del Álbum

✅ **Diseño Profesional y Elegante**
- Colores coordinados en tonos rosas
- Animaciones suaves y refinadas
- Totalmente responsivo (funciona en móvil, tablet y desktop)

✅ **Navegación Intuitiva**
- Menú fijo en la parte superior
- Scroll suave entre secciones
- Scroll facilidad en cualquier dispositivo

✅ **Galería Interactiva**
- Haz clic en cualquier foto para ampliarla (lightbox)
- Efectos hover elegantes
- Animaciones de entrada en scroll

✅ **Múltiples Secciones**
1. **Portada** - Mensaje de bienvenida
2. **Galería Principal** - Tu colección de fotos
3. **Recuerdos Especiales** - Textos emotivos personalizados
4. **Tu Historia** - Línea de tiempo de momentos memorables
5. **Mensajes** - Deseos especiales para abuelita

✅ **Reproductor de Música Flotante**
- Botón flotante 🎵 en la esquina inferior derecha
- Click para reproducir/pausar
- Se reproduce automáticamente al interactuar con la página

✅ **Opciones de Impresión**
- Botón para imprimir el álbum (Ctrl+P)
- Se verá hermoso en papel

✅ **Botón de Compartir**
- Comparte el álbum en redes sociales o por email
- Funciona en dispositivos móviles

## 🎨 Personalización Avanzada

### Cambiar Colores

Si quieres cambiar el esquema de colores, edita `assets/css/styles.css`:

```css
:root {
    --primary-color: #d63384;      /* Color principal (rosado) */
    --secondary-color: #e83e8c;    /* Color secundario */
    --accent-color: #ff6b9d;       /* Color de acentos */
    --light-bg: #fff0f5;           /* Fondo claro */
    --lighter-bg: #fce4ec;         /* Fondo más claro */
}
```

### Agregar Más Fotos

Para agregar más tarjetas de fotos, copia este código en la sección de "Galería Principal":

```html
<div class="photo-card">
    <img src="assets/img/foto7.jpg" alt="Descripción de la foto">
    <div class="photo-label">Tu etiqueta aquí</div>
</div>
```

### Agregar Más Secciones

Puedes duplicar secciones como "Recuerdos Especiales" para agregar más contenido.

## 💡 Tips para Mejores Resultados

1. **Fotos de Alta Calidad:** Las fotos se verán mejor si son de buena calidad y bien iluminadas
2. **Variedad de Momentos:** Mezcla fotos recientes con fotos antiguas para contar una historia
3. **Música Apropiada:** Elige una canción que evoque emociones positivas
4. **Personalización:** Cambia los textos para que sean más personales y específicos
5. **Prueba en Móvil:** Abre el álbum en un teléfono para asegurarte de que se ve bien

## 🌐 Compartir el Álbum

Tienes varias opciones:

### Opción 1: Enviar por Email
- Comprime la carpeta completa (Click derecho > Enviar a > Carpeta comprimida)
- Envía el archivo ZIP por email
- Quien lo reciba puede descomprimirlo y abrir el `index.html`

### Opción 2: Compartir en Google Drive
- Sube toda la carpeta a Google Drive
- Comparte el enlace con familiares
- Pueden verlo directamente desde el navegador (con algunas limitaciones)

### Opción 3: Hostear en Línea (Avanzado)
- Sube los archivos a Netlify, Vercel o similar
- Obtén un link para compartir con todos

### Opción 4: USB o Pendrive
- Copia la carpeta completa a un pendrive
- Regálalo con el álbum listo para usar

## 🔧 Solución de Problemas

### La música no se reproduce
- Asegúrate de que el archivo se llame exactamente `musica.mp3`
- Verifica que esté en la carpeta `assets/music/`
- Algunos navegadores requieren interacción antes de reproducir (haz clic en la página)
- Haz clic en el botón 🎵 para reproducir manualmente

### Las fotos no se ven
- Verifica que los archivos estén en `assets/img/`
- Asegúrate de que los nombres sean exactos: `foto1.jpg`, `foto2.jpg`, etc.
- El navegador mostrará un placeholder bonito si las fotos no existen

### El álbum se ve extraño en móvil
- El diseño es completamente responsivo, debería verse bien
- Intenta refrescar la página (F5 o Ctrl+R)
- Cierra y abre el navegador

## 📱 Compatibilidad

- ✅ Chrome, Edge, Firefox (últimas versiones)
- ✅ Safari (iOS)
- ✅ Android Chrome
- ✅ Tablets y dispositivos móviles
- ✅ Impresión en papel

## 🎁 Detalles Especiales

El álbum incluye:
- **Animaciones suaves** que se activan al hacer scroll
- **Efectos de hover** elegantes en las fotos
- **Lightbox interactivo** para ver fotos en grande
- **Footer personalizado** con corazón animado
- **Estilos de impresión** optimizados para papel
- **Fuentes hermosas** de Google Fonts

## 💝 Notas Finales

Este álbum ha sido creado especialmente para sorprender a tu abuela en su día especial. 
Cada sección puede ser personalizada para hacerlo aún más especial.

¡Espero que le encante y que disfrutes creando estos bellos recuerdos! 🎂❤️

---

**Versión:** 1.0  
**Creado con:** HTML5, CSS3, JavaScript  
**Última actualización:** 2025
