// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
  // Mobile Navigation Toggle
  const navToggle = document.querySelector('.nav__toggle');
  const navList = document.querySelector('.nav__list');
  
  if (navToggle && navList) {
    navToggle.addEventListener('click', function() {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', !isExpanded);
      navList.setAttribute('aria-expanded', !isExpanded);
    });
  }
  
  // Quantity Selector
  const quantityMinus = document.querySelector('.quantity__btn--minus');
  const quantityPlus = document.querySelector('.quantity__btn--plus');
  const quantityValue = document.querySelector('.quantity__value');
  
  if (quantityMinus && quantityPlus && quantityValue) {
    quantityMinus.addEventListener('click', function() {
      let value = parseInt(quantityValue.textContent);
      if (value > 1) {
        quantityValue.textContent = value - 1;
        quantityValue.setAttribute('aria-valuenow', value - 1);
      }
    });
    
    quantityPlus.addEventListener('click', function() {
      let value = parseInt(quantityValue.textContent);
      if (value < 99) {
        quantityValue.textContent = value + 1;
        quantityValue.setAttribute('aria-valuenow', value + 1);
      }
    });
  }
  
  // Add to Cart Button
  const addToCartBtn = document.querySelector('.btn--primary');
  if (addToCartBtn && addToCartBtn.textContent.includes('В КОРЗИНУ')) {
    addToCartBtn.addEventListener('click', function() {
      const quantity = parseInt(quantityValue.textContent);
      
      // Animate button
      this.style.transform = 'scale(0.95)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
      
      // Show success message
      const message = document.createElement('div');
      message.className = 'cart-message';
      message.textContent = `Добавлено ${quantity} товар(ов) в корзину`;
      message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--color-primary);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
      `;
      
      document.body.appendChild(message);
      
      setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => message.remove(), 300);
      }, 3000);
    });
  }
  
  // GSAP Animations
  if (typeof gsap !== 'undefined') {
    // Animate hero elements
    gsap.from('.hero__title', {
      duration: 1,
      y: 50,
      opacity: 0,
      ease: 'power3.out'
    });
    
    gsap.from('.hero__description', {
      duration: 1,
      y: 30,
      opacity: 0,
      delay: 0.3,
      ease: 'power3.out'
    });
    
    gsap.from('.product-bottle', {
      duration: 1.5,
      y: 100,
      opacity: 0,
      rotation: -5,
      ease: 'power3.out'
    });
    
    gsap.from('.product-tomatoes', {
      duration: 1.5,
      y: 50,
      opacity: 0,
      rotation: 10,
      delay: 0.5,
      ease: 'power3.out'
    });
    
    // Animate buttons
    gsap.from('.btn', {
      duration: 0.8,
      scale: 0.8,
      opacity: 0,
      delay: 1,
      stagger: 0.1,
      ease: 'back.out(1.7)'
    });
  }
  
  // Add CSS animations
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    
    @keyframes slideOut {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
    
    /* Focus styles for accessibility */
    button:focus,
    a:focus,
    input:focus {
      outline: 2px solid var(--color-primary);
      outline-offset: 2px;
    }
  `;
  document.head.appendChild(style);
});