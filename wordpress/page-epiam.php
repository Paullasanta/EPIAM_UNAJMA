<?php
/**
 * Template Name: Portal EPIAM - Ingeniería Ambiental UNAJMA
 * Description: Plantilla oficial modular para la Escuela Profesional de Ingeniería Ambiental (Facultad de Ingeniería - UNAJMA)
 * Version: 2.0
 * Author: EPIAM UNAJMA
 */

get_header(); ?>

<!-- Carga de Fuentes y Estilos Oficiales UNAJMA -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css">
<script src="https://cdn.tailwindcss.com"></script>

<!-- Estilos Modulares Locales de la EPIAM -->
<link rel="stylesheet" href="<?php echo get_stylesheet_directory_uri(); ?>/epiam-assets/css/unajma-theme.css">
<link rel="stylesheet" href="<?php echo get_stylesheet_directory_uri(); ?>/epiam-assets/chatbot/chatbot.css">

<div class="epiam-portal-wrapper font-sans text-slate-800 bg-[#F0F5FA] antialiased">

    <?php 
    // 1. Top Bar Institucional
    get_template_part('template-parts/epiam/topbar'); 

    // 2. Navegación Principal y Logo Oficial
    get_template_part('template-parts/epiam/header-nav'); 

    // 3. Hero Banner
    get_template_part('template-parts/epiam/hero'); 

    // 4. Nosotros / Misión / Visión / Perfil Egresado
    get_template_part('template-parts/epiam/nosotros'); 

    // 5. Estatuto Universitario y Normativa Institucional (Obligatorio Ley 30220)
    get_template_part('template-parts/epiam/estatuto'); 

    // 6. Plan de Estudios y Malla Curricular (10 Ciclos)
    get_template_part('template-parts/epiam/malla'); 

    // 7. Laboratorios Especializados (Campus Ayabacas)
    get_template_part('template-parts/epiam/laboratorios'); 

    // 8. Líneas de Investigación y Renacyt
    get_template_part('template-parts/epiam/investigacion'); 

    // 9. Plana Docente y Autoridades
    get_template_part('template-parts/epiam/docentes'); 

    // 10. Noticias y Comunicados
    get_template_part('template-parts/epiam/noticias'); 

    // 11. Portales y Servicios Universitarios
    get_template_part('template-parts/epiam/servicios'); 

    // 12. Contacto y Sedes
    get_template_part('template-parts/epiam/contacto'); 

    // 13. Footer Institucional UNAJMA
    get_template_part('template-parts/epiam/footer'); 
    ?>

</div>

<!-- Scripts Modulares -->
<script src="<?php echo get_stylesheet_directory_uri(); ?>/epiam-assets/js/malla-data.js"></script>
<script src="<?php echo get_stylesheet_directory_uri(); ?>/epiam-assets/js/main.js"></script>
<script src="<?php echo get_stylesheet_directory_uri(); ?>/epiam-assets/chatbot/chatbot.js"></script>

<?php get_footer(); ?>
