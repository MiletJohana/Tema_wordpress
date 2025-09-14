<?php
/**
 * Modal de Oferta de Descuento - Exit Intent
 * Se muestra cuando el usuario intenta salir del sitio
 */
?>


<div id="exitOfferModal" class="exit-modal-overlay">
    <div class="exit-modal-container">
        <div class="exit-modal-content">
     
            <button class="exit-modal-close" id="closeExitModal">&times;</button>
            
            <div class="exit-modal-image">
                <img src="<?php echo get_template_directory_uri(); ?>/pop-up.png" alt="Oferta Especial BRAVUS" class="offer-image">
            </div>
        </div>
    </div>
</div>

<button id="testModalBtn" class="test-modal-btn">Probar Modal</button>
