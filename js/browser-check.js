// Browser compatibility check
document.addEventListener('DOMContentLoaded', function() {
  // Add browser class for specific fixes
  const ua = navigator.userAgent.toLowerCase();
  
  if (ua.indexOf('safari') !== -1 && ua.indexOf('chrome') === -1) {
    document.body.classList.add('is-safari');
  }
  if (ua.indexOf('firefox') !== -1) {
    document.body.classList.add('is-firefox');
  }
  if (ua.indexOf('msie') !== -1 || ua.indexOf('trident') !== -1) {
    document.body.classList.add('is-ie');
    
    // Add IE specific styles
    const style = document.createElement('style');
    style.textContent = `
      /* IE specific fixes */
      .is-ie .logo__image {
        display: none;
      }
      
      .is-ie .product-container {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
    `;
    document.head.appendChild(style);
  }
  
  // Check for CSS Grid support
  if (!('grid' in document.documentElement.style)) {
    document.body.classList.add('no-grid');
    
    // Add fallback for grid
    const style = document.createElement('style');
    style.textContent = `
      .no-grid .gallery-grid {
        display: flex;
        flex-wrap: wrap;
      }
      
      .no-grid .gallery-item {
        flex: 1 0 300px;
        margin: 10px;
      }
    `;
    document.head.appendChild(style);
  }
});