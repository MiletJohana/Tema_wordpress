/**
 * Custom Slider JavaScript
 * 
 * @package Astra
 */

(function() {
    'use strict';

    class CustomSlider {
        constructor() {
            this.slider = document.getElementById('customSlider');
            this.slides = document.querySelectorAll('.slide');
            this.dots = document.querySelectorAll('.dot');
            this.prevBtn = document.getElementById('prevBtn');
            this.nextBtn = document.getElementById('nextBtn');
            
            this.currentSlide = 0;
            this.totalSlides = this.slides.length;
            this.isTransitioning = false;
            this.autoPlayInterval = null;
            this.autoPlayDelay = 5000; 
            this.init();
        }

        init() {
            if (!this.slider || this.slides.length === 0) {
                console.warn('Custom Slider: Slider elements not found');
                return;
            }

            this.setupEventListeners();
            this.startAutoPlay();
            this.setupKeyboardNavigation();
            this.setupTouchNavigation();
            this.setupIntersectionObserver();
        }

        setupEventListeners() {
            // Navigation buttons
            if (this.prevBtn) {
                this.prevBtn.addEventListener('click', () => this.previousSlide());
            }
            
            if (this.nextBtn) {
                this.nextBtn.addEventListener('click', () => this.nextSlide());
            }

            this.dots.forEach((dot, index) => {
                dot.addEventListener('click', () => this.goToSlide(index));
            });

            // Pause hover
            this.slider.addEventListener('mouseenter', () => this.pauseAutoPlay());
            this.slider.addEventListener('mouseleave', () => this.startAutoPlay());

            // Pause 
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    this.pauseAutoPlay();
                } else {
                    this.startAutoPlay();
                }
            });
        }

        setupKeyboardNavigation() {
            document.addEventListener('keydown', (e) => {
                if (this.slider.matches(':hover') || document.activeElement.closest('.custom-slider-container')) {
                    switch(e.key) {
                        case 'ArrowLeft':
                            e.preventDefault();
                            this.previousSlide();
                            break;
                        case 'ArrowRight':
                            e.preventDefault();
                            this.nextSlide();
                            break;
                        case 'Home':
                            e.preventDefault();
                            this.goToSlide(0);
                            break;
                        case 'End':
                            e.preventDefault();
                            this.goToSlide(this.totalSlides - 1);
                            break;
                    }
                }
            });
        }

        setupTouchNavigation() {
            let startX = 0;
            let startY = 0;
            let endX = 0;
            let endY = 0;
            let isDragging = false;

            this.slider.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
                startY = e.touches[0].clientY;
                isDragging = true;
                this.pauseAutoPlay();
            });

            this.slider.addEventListener('touchmove', (e) => {
                if (!isDragging) return;
                e.preventDefault();
            });

            this.slider.addEventListener('touchend', (e) => {
                if (!isDragging) return;
                
                endX = e.changedTouches[0].clientX;
                endY = e.changedTouches[0].clientY;
                
                const deltaX = endX - startX;
                const deltaY = endY - startY;
                if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
                    if (deltaX > 0) {
                        this.previousSlide();
                    } else {
                        this.nextSlide();
                    }
                }
                
                isDragging = false;
                this.startAutoPlay();
            });

            let isMouseDown = false;
            let mouseStartX = 0;

            this.slider.addEventListener('mousedown', (e) => {
                isMouseDown = true;
                mouseStartX = e.clientX;
                this.pauseAutoPlay();
                e.preventDefault();
            });

            document.addEventListener('mousemove', (e) => {
                if (!isMouseDown) return;
                e.preventDefault();
            });

            document.addEventListener('mouseup', (e) => {
                if (!isMouseDown) return;
                
                const deltaX = e.clientX - mouseStartX;
                
                if (Math.abs(deltaX) > 50) {
                    if (deltaX > 0) {
                        this.previousSlide();
                    } else {
                        this.nextSlide();
                    }
                }
                
                isMouseDown = false;
                this.startAutoPlay();
            });
        }

        setupIntersectionObserver() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        this.startAutoPlay();
                    } else {
                        this.pauseAutoPlay();
                    }
                });
            }, {
                threshold: 0.5
            });

            observer.observe(this.slider);
        }

        goToSlide(slideIndex) {
            if (this.isTransitioning || slideIndex === this.currentSlide) {
                return;
            }

            this.isTransitioning = true;
            this.pauseAutoPlay();

            // Remove active 
            this.slides[this.currentSlide].classList.remove('active');
            this.dots[this.currentSlide].classList.remove('active');

            // Update slide
            this.currentSlide = slideIndex;

            // Add active 
            this.slides[this.currentSlide].classList.add('active');
            this.dots[this.currentSlide].classList.add('active');

            // Reset animations 
            this.resetSlideAnimations();

            // Update navigation button 
            this.updateNavigationButtons();
            setTimeout(() => {
                this.isTransitioning = false;
                this.startAutoPlay();
            }, 800);
        }

        nextSlide() {
            const nextIndex = (this.currentSlide + 1) % this.totalSlides;
            this.goToSlide(nextIndex);
        }

        previousSlide() {
            const prevIndex = (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
            this.goToSlide(prevIndex);
        }

        resetSlideAnimations() {
            const currentSlideElement = this.slides[this.currentSlide];
            const animatedElements = currentSlideElement.querySelectorAll('[class*="animate-"]');
            
            animatedElements.forEach(element => {
                element.style.animation = 'none';
                element.offsetHeight; 
                element.style.animation = null;
            });
        }

        updateNavigationButtons() {
            // Update button states 
            if (this.prevBtn && this.nextBtn) {
                this.prevBtn.disabled = false;
                this.nextBtn.disabled = false;
            }
        }

        startAutoPlay() {
            this.pauseAutoPlay();
            this.autoPlayInterval = setInterval(() => {
                this.nextSlide();
            }, this.autoPlayDelay);
        }

        pauseAutoPlay() {
            if (this.autoPlayInterval) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        }

        // Public methods 
        play() {
            this.startAutoPlay();
        }

        pause() {
            this.pauseAutoPlay();
        }

        getCurrentSlide() {
            return this.currentSlide;
        }

        getTotalSlides() {
            return this.totalSlides;
        }
    }

    // Initialize slider 
    function initSlider() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                window.customSlider = new CustomSlider();
            });
        } else {
            window.customSlider = new CustomSlider();
        }
    }

    initSlider();

    window.CustomSlider = CustomSlider;
    window.sliderUtils = {
        goToSlide: (index) => {
            if (window.customSlider) {
                window.customSlider.goToSlide(index);
            }
        },
        nextSlide: () => {
            if (window.customSlider) {
                window.customSlider.nextSlide();
            }
        },
        previousSlide: () => {
            if (window.customSlider) {
                window.customSlider.previousSlide();
            }
        },
        play: () => {
            if (window.customSlider) {
                window.customSlider.play();
            }
        },
        pause: () => {
            if (window.customSlider) {
                window.customSlider.pause();
            }
        }
    };

})();
