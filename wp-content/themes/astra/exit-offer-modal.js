/**
 * Exit Intent Modal 
 */

(function() {
    'use strict';
    
    let modal = null;
    let hasShown = false;
    let isInitialized = false;
    
    
    const config = {
        delay: 1000, 
        cookieName: 'exit_offer_shown',
        cookieExpiry: 1, 
        threshold: 100 
    };
    
   
    function init() {
        if (isInitialized) return;
        isInitialized = true;
        
        console.log('Exit Intent Modal: Inicializando...');
        
       
        setupModal();
        
       
        if (hasShownModal()) {
            console.log('Exit Intent Modal: Ya se mostró anteriormente');
            return;
        }
        
        
        setTimeout(() => {
            bindEvents();
        }, config.delay);
        
        console.log('Exit Intent Modal: Listo para detectar exit intent');
    }
    
 
    function setupModal() {
        modal = document.getElementById('exitOfferModal');
        
        if (!modal) {
            console.error('Exit Intent Modal: Modal no encontrado');
            return;
        }
        
   
        const closeBtn = document.getElementById('closeExitModal');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeModal);
        }
        
       
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeModal();
            }
        });
        
     
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && modal.classList.contains('show')) {
                closeModal();
            }
        });
        
        
        const testBtn = document.getElementById('testModalBtn');
        if (testBtn) {
            testBtn.addEventListener('click', showModal);
        }
                
        console.log('Exit Intent Modal: Modal configurado correctamente');
    }
    
    function bindEvents() {
        console.log('Exit Intent Modal: Vinculando eventos...');
        document.addEventListener('mouseleave', function(e) {
            if (e.clientY <= 0) {
                console.log('Exit Intent Modal: Mouse leave detectado');
                showModal();
            }
        });
        document.addEventListener('mousemove', function(e) {
            if (e.clientY <= config.threshold) {
                console.log('Exit Intent Modal: Mouse cerca del borde superior');
                showModal();
            }
        });
        
        window.addEventListener('beforeunload', function(e) {
            if (!hasShown) {
                showModal();
                e.preventDefault();
                e.returnValue = '';
            }
        });
        
        setTimeout(function() {
            if (!hasShown) {
                console.log('Exit Intent Modal: Mostrando por fallback');
                showModal();
            }
        }, 10000);
    }
    
    // Mostrar el modal
    function showModal() {
        if (hasShown || !modal) {
            return;
        }
        
        hasShown = true;
        console.log('Exit Intent Modal: Mostrando modal...');  
        modal.classList.add('show');
        document.body.classList.add('modal-open');
        setCookie(config.cookieName, 'true', config.cookieExpiry);
        const testBtn = document.getElementById('testModalBtn');
        if (testBtn) {
            testBtn.style.display = 'none';
        }
        
        setTimeout(function() {
            if (modal.classList.contains('show')) {
                closeModal();
            }
        }, 30000);
    }
    
    function closeModal() {
        if (!modal) return;
        
        console.log('Exit Intent Modal: Cerrando modal...');
        
        modal.classList.remove('show');
        document.body.classList.remove('modal-open');
    }
    

    function hasShownModal() {
        return getCookie(config.cookieName) === 'true';
    }
    
    function setCookie(name, value, days) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
    }
    
    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }
    
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
    
})();
