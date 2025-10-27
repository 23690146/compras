// Archivo: script.js

(function(){
  const mainImage = document.getElementById('mainImage');
  const thumbBtns = document.querySelectorAll('.thumb-btn');
  const showBtn = document.getElementById('showDesc');
  const hideBtn = document.getElementById('hideDesc');
  const desc = document.getElementById('description');
  const highlightBtn = document.getElementById('highlightBtn');
  const price = document.getElementById('price');

  // Agregar clase de alta calidad a todas las imágenes
  function optimizeImageQuality(img) {
    img.classList.add('high-quality-image');
    img.setAttribute('loading', 'eager'); // Carga prioritaria
    img.setAttribute('decoding', 'sync'); // Decodificación síncrona
  }

  // Función para precargar imágenes
  function preloadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      optimizeImageQuality(img);
      img.onload = () => resolve(src);
      img.onerror = reject;
      img.src = src;
    });
  }

  // Optimizar calidad de imagen principal
  optimizeImageQuality(mainImage);

  // Optimizar calidad de miniaturas
  document.querySelectorAll('.thumbs img').forEach(img => {
    optimizeImageQuality(img);
  });

  // Precargar todas las imágenes al cargar la página
  window.addEventListener('load', function() {
    const allImages = [
      '1.webp',
      '2.webp', 
      '3.webp',
      '4.webp'
    ];

    allImages.forEach(src => {
      preloadImage(src).catch(err => {
        console.warn('Error al cargar imagen:', src);
      });
    });

    // Marcar imagen principal como cargada
    mainImage.classList.add('loaded');
  });

  // Cambiar imagen principal
  thumbBtns.forEach(btn => {
    btn.addEventListener('click', function(){
      const src = btn.getAttribute('data-src');
      
      // Mostrar estado de carga
      mainImage.classList.remove('loaded');
      mainImage.classList.add('loading');
      
      // Quitar clase active de todos los botones
      thumbBtns.forEach(b => b.classList.remove('active'));
      // Agregar clase active al botón clickeado
      this.classList.add('active');

      preloadImage(src)
        .then(() => {
          // Pequeño delay para permitir que el navegador procese la imagen
          setTimeout(() => {
            mainImage.setAttribute('src', src);
            optimizeImageQuality(mainImage);
            mainImage.classList.remove('loading');
            mainImage.classList.add('loaded');
            mainImage.classList.add('image-loaded');
            
            // Remover la clase de animación después de completarse
            setTimeout(() => {
              mainImage.classList.remove('image-loaded');
            }, 300);
          }, 50);
        })
        .catch(err => {
          console.error('Error al cargar imagen:', err);
          mainImage.classList.remove('loading');
          mainImage.classList.add('loaded');
        });
    });
  });

  // Mostrar / ocultar descripción
  showBtn.addEventListener('click', function(){
    desc.classList.remove('hidden');
    desc.setAttribute('aria-hidden', 'false');
  });
  
  hideBtn.addEventListener('click', function(){
    desc.classList.add('hidden');
    desc.setAttribute('aria-hidden', 'true');
  });

  // Resaltar precio
  highlightBtn.addEventListener('click', function(){
    price.classList.toggle('highlight');
    highlightBtn.textContent = price.classList.contains('highlight')
      ? 'Quitar resaltado'
      : 'Resaltar precio';
  });

  // Agregar evento al botón "Agregar al carrito"
  document.getElementById('addCart').addEventListener('click', function() {
    alert('Producto agregado al carrito');
    this.textContent = '✓ Agregado';
    this.style.background = '#4CAF50';
    
    setTimeout(() => {
      this.textContent = 'Agregar al carrito';
      this.style.background = '';
    }, 2000);
  });

})();