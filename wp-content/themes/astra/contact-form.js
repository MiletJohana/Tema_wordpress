/**
 * Contact Form JavaScript - BRAVUS
 * 
 * @package Astra
 */

(function() {
    'use strict';

    class ContactForm {
        constructor() {
            this.form = document.getElementById('contactForm');
            this.messageContainer = document.getElementById('formMessage');
            this.submitBtn = this.form?.querySelector('.submit-btn');
            this.btnText = this.submitBtn?.querySelector('.btn-text');
            this.btnLoader = this.submitBtn?.querySelector('.btn-loader');
            
            this.init();
        }

        init() {
            if (!this.form) return;

            this.setupEventListeners();
            this.setupFileUpload();
            this.setupFormValidation();
        }

        setupEventListeners() {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
            
            // Validación en tiempo real
            const inputs = this.form.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                input.addEventListener('blur', () => this.validateField(input));
                input.addEventListener('input', () => this.clearFieldError(input));
            });
        }

        setupFileUpload() {
            const fileInput = this.form.querySelector('input[type="file"]');
            const fileDisplay = this.form.querySelector('.file-upload-display');
            const fileText = fileDisplay?.querySelector('.file-text');

            if (fileInput && fileDisplay && fileText) {
                fileInput.addEventListener('change', (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        // Validar tamaño (5MB máximo)
                        if (file.size > 5 * 1024 * 1024) {
                            this.showMessage('El archivo es demasiado grande. Máximo 5MB.', 'error');
                            fileInput.value = '';
                            return;
                        }

                        // Validar tipo de archivo
                        const allowedTypes = [
                            'application/pdf',
                            'application/msword',
                            'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
                            'image/jpeg',
                            'image/jpg',
                            'image/png',
                            'image/gif'
                        ];

                        if (!allowedTypes.includes(file.type)) {
                            this.showMessage('Tipo de archivo no permitido.', 'error');
                            fileInput.value = '';
                            return;
                        }

                        fileText.textContent = file.name;
                        fileDisplay.style.borderColor = 'var(--bravus-red)';
                        fileDisplay.style.background = 'var(--bravus-red-light)';
                        fileDisplay.style.color = 'var(--bravus-red)';
                    } else {
                        fileText.textContent = 'Seleccionar archivo';
                        fileDisplay.style.borderColor = 'var(--bravus-border)';
                        fileDisplay.style.background = 'var(--bravus-gray)';
                        fileDisplay.style.color = 'var(--bravus-text)';
                    }
                });
            }
        }

        setupFormValidation() {
            // Validación personalizada para email
            const emailInput = this.form.querySelector('input[type="email"]');
            if (emailInput) {
                emailInput.addEventListener('input', (e) => {
                    const email = e.target.value;
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    
                    if (email && !emailRegex.test(email)) {
                        this.showFieldError(emailInput, 'Por favor, ingresa un email válido');
                    } else {
                        this.clearFieldError(emailInput);
                    }
                });
            }
        }

        validateField(field) {
            const value = field.value.trim();
            const fieldName = field.name;
            let isValid = true;
            let errorMessage = '';

            // Validaciones específicas por campo
            switch (fieldName) {
                case 'nombre':
                case 'apellido':
                    if (!value) {
                        errorMessage = 'Este campo es obligatorio';
                        isValid = false;
                    } else if (value.length < 2) {
                        errorMessage = 'Mínimo 2 caracteres';
                        isValid = false;
                    }
                    break;

                case 'email':
                    if (!value) {
                        errorMessage = 'Este campo es obligatorio';
                        isValid = false;
                    } else {
                        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailRegex.test(value)) {
                            errorMessage = 'Por favor, ingresa un email válido';
                            isValid = false;
                        }
                    }
                    break;

                case 'mensaje':
                    if (!value) {
                        errorMessage = 'Este campo es obligatorio';
                        isValid = false;
                    } else if (value.length < 10) {
                        errorMessage = 'Mínimo 10 caracteres';
                        isValid = false;
                    }
                    break;

                case 'privacidad':
                    if (!field.checked) {
                        errorMessage = 'Debes aceptar la política de privacidad';
                        isValid = false;
                    }
                    break;
            }

            if (!isValid) {
                this.showFieldError(field, errorMessage);
            } else {
                this.clearFieldError(field);
            }

            return isValid;
        }

        showFieldError(field, message) {
            this.clearFieldError(field);
            
            field.style.borderColor = 'var(--bravus-red)';
            
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error';
            errorDiv.textContent = message;
            errorDiv.style.color = 'var(--bravus-red)';
            errorDiv.style.fontSize = '0.85rem';
            errorDiv.style.marginTop = '5px';
            
            field.parentNode.appendChild(errorDiv);
        }

        clearFieldError(field) {
            field.style.borderColor = 'var(--bravus-border)';
            
            const existingError = field.parentNode.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }
        }

        validateForm() {
            const requiredFields = this.form.querySelectorAll('[required]');
            let isValid = true;

            requiredFields.forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            return isValid;
        }

        async handleSubmit(e) {
            e.preventDefault();

            if (!this.validateForm()) {
                this.showMessage('Por favor, corrige los errores en el formulario.', 'error');
                return;
            }

            this.setLoading(true);

            try {
                const formData = new FormData(this.form);
                
                // Agregar acción para WordPress
                formData.append('action', 'bravus_contact_form');
                formData.append('nonce', this.getNonce());

                const response = await fetch(ajaxurl || '/wp-admin/admin-ajax.php', {
                    method: 'POST',
                    body: formData
                });

                const result = await response.json();

                if (result.success) {
                    this.showMessage('¡Mensaje enviado correctamente! Te responderemos pronto.', 'success');
                    this.form.reset();
                    this.resetFileUpload();
                } else {
                    this.showMessage(result.data || 'Error al enviar el mensaje. Inténtalo de nuevo.', 'error');
                }

            } catch (error) {
                console.error('Error:', error);
                this.showMessage('Error de conexión. Inténtalo de nuevo.', 'error');
            } finally {
                this.setLoading(false);
            }
        }

        setLoading(loading) {
            if (loading) {
                this.submitBtn.disabled = true;
                this.btnText.style.display = 'none';
                this.btnLoader.style.display = 'block';
            } else {
                this.submitBtn.disabled = false;
                this.btnText.style.display = 'block';
                this.btnLoader.style.display = 'none';
            }
        }

        showMessage(message, type) {
            this.messageContainer.textContent = message;
            this.messageContainer.className = `form-message ${type}`;
            this.messageContainer.style.display = 'block';

            // Auto-hide después de 5 segundos
            setTimeout(() => {
                this.messageContainer.style.display = 'none';
            }, 5000);

            // Scroll to message
            this.messageContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        resetFileUpload() {
            const fileInput = this.form.querySelector('input[type="file"]');
            const fileDisplay = this.form.querySelector('.file-upload-display');
            const fileText = fileDisplay?.querySelector('.file-text');

            if (fileInput && fileDisplay && fileText) {
                fileInput.value = '';
                fileText.textContent = 'Seleccionar archivo';
                fileDisplay.style.borderColor = 'var(--bravus-border)';
                fileDisplay.style.background = 'var(--bravus-gray)';
                fileDisplay.style.color = 'var(--bravus-text)';
            }
        }

        getNonce() {
            // En un entorno real, deberías obtener el nonce desde WordPress
            return 'contact_form_nonce';
        }
    }

    // Inicializar cuando el DOM esté listo
    function initContactForm() {
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => {
                new ContactForm();
            });
        } else {
            new ContactForm();
        }
    }

    // Inicializar
    initContactForm();

})();
