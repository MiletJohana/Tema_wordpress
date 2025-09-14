<?php
/**
 * Contact Form Handler - BRAVUS
 * 
 * @package Astra
 */

// Prevenir acceso directo
if (!defined('ABSPATH')) {
    exit;
}

// Función para manejar el envío del formulario
function bravus_handle_contact_form() {
    // Verificar nonce para seguridad
    if (!wp_verify_nonce($_POST['nonce'], 'contact_form_nonce')) {
        wp_die('Error de seguridad');
    }

    // Sanitizar datos del formulario
    $nombre = sanitize_text_field($_POST['nombre']);
    $apellido = sanitize_text_field($_POST['apellido']);
    $email = sanitize_email($_POST['email']);
    $mensaje = sanitize_textarea_field($_POST['mensaje']);
    
    // Validar datos requeridos
    if (empty($nombre) || empty($apellido) || empty($email) || empty($mensaje)) {
        wp_send_json_error('Todos los campos obligatorios deben ser completados.');
        return;
    }

    // Validar email
    if (!is_email($email)) {
        wp_send_json_error('Por favor, ingresa un email válido.');
        return;
    }

    // Procesar archivo adjunto si existe
    $archivo_info = '';
    if (!empty($_FILES['archivo']['name'])) {
        $archivo_result = bravus_handle_file_upload($_FILES['archivo']);
        if ($archivo_result['success']) {
            $archivo_info = "\n\nArchivo adjunto: " . $archivo_result['filename'];
        } else {
            wp_send_json_error($archivo_result['message']);
            return;
        }
    }

    // Preparar el mensaje de email
    $subject = 'Nuevo mensaje de contacto - BRAVUS';
    $message = "Nuevo mensaje de contacto recibido:\n\n";
    $message .= "Nombre: " . $nombre . "\n";
    $message .= "Apellido: " . $apellido . "\n";
    $message .= "Email: " . $email . "\n";
    $message .= "Mensaje:\n" . $mensaje . $archivo_info;
    $message .= "\n\n---\nEnviado desde el sitio web BRAVUS";

    // Configurar headers del email
    $headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . get_bloginfo('name') . ' <noreply@' . $_SERVER['HTTP_HOST'] . '>',
        'Reply-To: ' . $nombre . ' ' . $apellido . ' <' . $email . '>'
    );

    // Email de administrador
    $admin_email = get_option('admin_email');
    
    // Enviar email al administrador
    $email_sent = wp_mail($admin_email, $subject, $message, $headers);

    // Email de confirmación al usuario
    $user_subject = 'Confirmación de mensaje recibido - BRAVUS';
    $user_message = "Hola " . $nombre . ",\n\n";
    $user_message .= "Hemos recibido tu mensaje y te responderemos lo antes posible.\n\n";
    $user_message .= "Resumen de tu mensaje:\n";
    $user_message .= "Nombre: " . $nombre . " " . $apellido . "\n";
    $user_message .= "Email: " . $email . "\n";
    $user_message .= "Mensaje: " . substr($mensaje, 0, 200) . (strlen($mensaje) > 200 ? '...' : '') . "\n\n";
    $user_message .= "Gracias por contactarnos.\n\n";
    $user_message .= "Equipo BRAVUS";

    $user_headers = array(
        'Content-Type: text/plain; charset=UTF-8',
        'From: ' . get_bloginfo('name') . ' <noreply@' . $_SERVER['HTTP_HOST'] . '>'
    );

    wp_mail($email, $user_subject, $user_message, $user_headers);

    // Guardar en la base de datos (opcional)
    bravus_save_contact_message($nombre, $apellido, $email, $mensaje, $archivo_info);

    if ($email_sent) {
        wp_send_json_success('Mensaje enviado correctamente.');
    } else {
        wp_send_json_error('Error al enviar el mensaje. Inténtalo de nuevo.');
    }
}

// Función para manejar la subida de archivos
function bravus_handle_file_upload($file) {
    // Verificar que no hay errores en la subida
    if ($file['error'] !== UPLOAD_ERR_OK) {
        return array('success' => false, 'message' => 'Error al subir el archivo.');
    }

    // Verificar tamaño (5MB máximo)
    $max_size = 5 * 1024 * 1024; // 5MB
    if ($file['size'] > $max_size) {
        return array('success' => false, 'message' => 'El archivo es demasiado grande. Máximo 5MB.');
    }

    // Verificar tipo de archivo
    $allowed_types = array(
        'pdf' => 'application/pdf',
        'doc' => 'application/msword',
        'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'jpg' => 'image/jpeg',
        'jpeg' => 'image/jpeg',
        'png' => 'image/png',
        'gif' => 'image/gif'
    );

    $file_type = wp_check_filetype($file['name']);
    if (!in_array($file_type['type'], $allowed_types)) {
        return array('success' => false, 'message' => 'Tipo de archivo no permitido.');
    }

    // Crear directorio de uploads si no existe
    $upload_dir = wp_upload_dir();
    $contact_dir = $upload_dir['basedir'] . '/contact-uploads';
    
    if (!file_exists($contact_dir)) {
        wp_mkdir_p($contact_dir);
    }

    // Generar nombre único para el archivo
    $filename = sanitize_file_name($file['name']);
    $filename = date('Y-m-d_H-i-s') . '_' . $filename;
    $filepath = $contact_dir . '/' . $filename;

    // Mover archivo
    if (move_uploaded_file($file['tmp_name'], $filepath)) {
        return array('success' => true, 'filename' => $filename, 'filepath' => $filepath);
    } else {
        return array('success' => false, 'message' => 'Error al guardar el archivo.');
    }
}

// Función para guardar mensaje en la base de datos
function bravus_save_contact_message($nombre, $apellido, $email, $mensaje, $archivo_info) {
    global $wpdb;

    $table_name = $wpdb->prefix . 'bravus_contact_messages';

    // Crear tabla si no existe
    $charset_collate = $wpdb->get_charset_collate();
    
    $sql = "CREATE TABLE IF NOT EXISTS $table_name (
        id mediumint(9) NOT NULL AUTO_INCREMENT,
        nombre varchar(100) NOT NULL,
        apellido varchar(100) NOT NULL,
        email varchar(100) NOT NULL,
        mensaje text NOT NULL,
        archivo_info text,
        fecha datetime DEFAULT CURRENT_TIMESTAMP,
        leido tinyint(1) DEFAULT 0,
        PRIMARY KEY (id)
    ) $charset_collate;";

    require_once(ABSPATH . 'wp-admin/includes/upgrade.php');
    dbDelta($sql);

    // Insertar mensaje
    $wpdb->insert(
        $table_name,
        array(
            'nombre' => $nombre,
            'apellido' => $apellido,
            'email' => $email,
            'mensaje' => $mensaje,
            'archivo_info' => $archivo_info,
            'fecha' => current_time('mysql')
        ),
        array('%s', '%s', '%s', '%s', '%s', '%s')
    );
}

// Hook para AJAX
add_action('wp_ajax_bravus_contact_form', 'bravus_handle_contact_form');
add_action('wp_ajax_nopriv_bravus_contact_form', 'bravus_handle_contact_form');

// Función para agregar scripts y estilos
function bravus_contact_form_scripts() {
    if (is_page_template('page-contacto.php')) {
        wp_enqueue_style('bravus-contact-form-css', get_template_directory_uri() . '/contact-form.css', array(), '1.0.0');
        wp_enqueue_script('bravus-contact-form-js', get_template_directory_uri() . '/contact-form.js', array(), '1.0.0', true);
        
        // Localizar script para AJAX
        wp_localize_script('bravus-contact-form-js', 'bravus_ajax', array(
            'ajax_url' => admin_url('admin-ajax.php'),
            'nonce' => wp_create_nonce('contact_form_nonce')
        ));
    }
}
add_action('wp_enqueue_scripts', 'bravus_contact_form_scripts');
?>
