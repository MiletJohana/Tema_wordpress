<?php
/**
 * Custom Slider Template
 * 
 * @package Astra
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}
?>
<div class="custom-slider-container">
    <div class="slider-wrapper">
        <div class="slider" id="customSlider">
            <!-- Slide 1 -->
            <div class="slide active" data-slide="1">
                <div class="slide-background bravus-slide-1">
                    <div class="slide-overlay"></div>
                    <div class="slide-content">
                        <div class="slide-text">
                            <h2 class="slide-title animate-fade-in-up">BRAVUS</h2>
                            <p class="slide-description animate-fade-in-up" style="animation-delay: 0.3s;">
                                Soluciones tecnológicas innovadoras para impulsar tu negocio al siguiente nivel
                            </p>
                            <div class="slide-buttons animate-fade-in-up" style="animation-delay: 0.6s;">
                                <a href="#contact" class="btn btn-primary">Comenzar Ahora</a>
                                <a href="#about" class="btn btn-secondary">Saber Más</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Slide 2 -->
            <div class="slide" data-slide="2">
                <div class="slide-background bravus-slide-2">
                    <div class="slide-overlay"></div>
                    <div class="slide-content">
                        <div class="slide-text">
                            <h2 class="slide-title animate-fade-in-up">Terminales POS</h2>
                            <p class="slide-description animate-fade-in-up" style="animation-delay: 0.3s;">
                                Soluciones de punto de venta modernas y eficientes para tu negocio
                            </p>
                            <div class="slide-buttons animate-fade-in-up" style="animation-delay: 0.6s;">
                                <a href="#services" class="btn btn-primary">Ver Productos</a>
                                <a href="#contact" class="btn btn-secondary">Contactar</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Slide 3 -->
            <div class="slide" data-slide="3">
                <div class="slide-background bravus-slide-3">
                    <div class="slide-overlay"></div>
                    <div class="slide-content">
                        <div class="slide-text">
                            <h2 class="slide-title animate-fade-in-up">Tecnología Cliver</h2>
                            <p class="slide-description animate-fade-in-up" style="animation-delay: 0.3s;">
                                Dispositivos inteligentes que revolucionan la forma de hacer negocios
                            </p>
                            <div class="slide-buttons animate-fade-in-up" style="animation-delay: 0.6s;">
                                <a href="#products" class="btn btn-primary">Ver Tecnología</a>
                                <a href="#contact" class="btn btn-secondary">Más Información</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <button class="slider-nav prev" id="prevBtn" aria-label="Slide anterior">
            <span class="arrow-symbol">&lt;</span>
        </button>
        <button class="slider-nav next" id="nextBtn" aria-label="Slide siguiente">
            <span class="arrow-symbol">&gt;</span>
        </button>

        <div class="slider-dots">
            <button class="dot active" data-slide="1" aria-label="Ir al slide 1"></button>
            <button class="dot" data-slide="2" aria-label="Ir al slide 2"></button>
            <button class="dot" data-slide="3" aria-label="Ir al slide 3"></button>
        </div>
    </div>
</div>
