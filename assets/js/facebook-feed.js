/**
 * Módulo de Integración con Facebook Graph API para EPIAM - UNAJMA
 * Carga automáticamente las publicaciones de la página de Facebook oficial
 * y las filtra mostrando solo las de los últimos 15 días (configurable).
 */

const FB_CONFIG = {
    pageId: '102503859447116',
    accessToken: 'EAAW4IfAKlZAsBSxo8MsvlLpPtYR04WcwHgWzRva4Tvj3jTqihb6UoL9TM4hlh85QAsSnZBZCaGnnOK5KZALtEfKYSvU6yfe6teAqaEh1UnWzYkDc3xR7jlhGmQOVfAAOntzaAWc4HKjSMm4gFTPKpv2zNBAPzsjdiNsiorXHTPB7v4dEilDZBBZAxfFWeIhwNu4RBr0lhMJObWg2CXd3lS2a88LN888EpDZBQQEWfNg6gZDZD',
    diasVigencia: 15,
    maxPosts: 10,
    cacheTimeMs: 30 * 60 * 1000, // 30 minutos de caché en navegador
    pageUrl: 'https://www.facebook.com/102503859447116'
};

/**
 * Formatea fechas a formato legible en español
 */
function formatearFechaPost(fechaIso) {
    try {
        const fecha = new Date(fechaIso);
        const hoy = new Date();
        const diffMs = hoy - fecha;
        const diffDias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
        const diffHoras = Math.floor(diffMs / (1000 * 60 * 60));

        if (diffHoras < 1) return 'Hace unos momentos';
        if (diffHoras < 24) return `Hace ${diffHoras} ${diffHoras === 1 ? 'hora' : 'horas'}`;
        if (diffDias === 1) return 'Ayer';
        if (diffDias < 7) return `Hace ${diffDias} días`;

        const opciones = { day: 'numeric', month: 'short', year: 'numeric' };
        return fecha.toLocaleDateString('es-PE', opciones);
    } catch (e) {
        return 'Fecha reciente';
    }
}

/**
 * Consulta las publicaciones en Facebook con caché local para rendimiento óptimo
 */
async function obtenerPostsFacebook() {
    const cacheKey = 'epiam_fb_posts_cache';
    const cacheTimeKey = 'epiam_fb_posts_timestamp';
    
    // Intentar leer de caché local si aún es válida
    try {
        const cachedTime = localStorage.getItem(cacheTimeKey);
        const cachedData = localStorage.getItem(cacheKey);
        if (cachedTime && cachedData && (Date.now() - parseInt(cachedTime, 10)) < FB_CONFIG.cacheTimeMs) {
            return JSON.parse(cachedData);
        }
    } catch (e) {
        console.warn('No se pudo acceder al almacenamiento local:', e);
    }

    const fields = 'id,message,created_time,full_picture,permalink_url';
    const url = `https://graph.facebook.com/v19.0/${FB_CONFIG.pageId}/posts?fields=${fields}&limit=${FB_CONFIG.maxPosts}&access_token=${FB_CONFIG.accessToken}`;

    try {
        const resp = await fetch(url);
        if (!resp.ok) {
            throw new Error(`Error en API Facebook: ${resp.status}`);
        }
        const json = await resp.json();
        const posts = json.data || [];

        // Guardar en caché
        try {
            localStorage.setItem(cacheKey, JSON.stringify(posts));
            localStorage.setItem(cacheTimeKey, Date.now().toString());
        } catch (e) {
            // Ignorar errores de quota de almacenamiento
        }

        return posts;
    } catch (error) {
        console.error('Error al consultar Facebook Graph API:', error);
        // Si falló el fetch pero tenemos caché antigua, la usamos como fallback
        try {
            const cachedData = localStorage.getItem(cacheKey);
            if (cachedData) return JSON.parse(cachedData);
        } catch (e) {}
        return [];
    }
}

/**
 * Renderiza la sección de noticias con los posts filtrados a los últimos 15 días
 */
async function renderizarNoticiasFacebook() {
    const contenedor = document.getElementById('news-grid');
    if (!contenedor) return;

    // Mostrar estado de carga visual elegante
    contenedor.innerHTML = `
        <div class="col-span-full py-16 text-center">
            <div class="inline-block animate-spin rounded-full h-10 w-10 border-4 border-epiam-primary border-t-transparent mb-4"></div>
            <p class="text-slate-600 font-medium">Sincronizando últimas noticias desde Facebook oficial...</p>
        </div>
    `;

    const posts = await obtenerPostsFacebook();
    const hoy = new Date();
    const limiteMs = FB_CONFIG.diasVigencia * 24 * 60 * 60 * 1000;

    // Filtrar publicaciones que estén dentro del periodo de 15 días
    const postsVigentes = posts.filter(post => {
        if (!post.created_time) return false;
        const fechaPost = new Date(post.created_time);
        const diferencia = hoy - fechaPost;
        // Permitir si tiene menos de 15 días (o si la fecha es muy cercana/futura por zona horaria)
        return diferencia <= limiteMs && diferencia >= -3600000;
    });

    // Caso 1: Si no hay publicaciones en los últimos 15 días
    if (postsVigentes.length === 0) {
        contenedor.innerHTML = `
            <div class="col-span-full bg-gradient-to-br from-slate-50 to-emerald-50/40 rounded-2xl p-10 border border-slate-200 text-center shadow-sm max-w-2xl mx-auto">
                <div class="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl shadow-inner">
                    <i class="fa-brands fa-facebook-f"></i>
                </div>
                <h3 class="font-heading text-xl font-bold text-slate-800 mb-2">
                    Sin nuevas publicaciones en los últimos ${FB_CONFIG.diasVigencia} días
                </h3>
                <p class="text-slate-600 text-sm mb-6 max-w-md mx-auto">
                    Actualmente no hay publicaciones emitidas en los últimos ${FB_CONFIG.diasVigencia} días. Puedes revisar nuestro archivo y transmisiones directamente en la página oficial.
                </p>
                <a href="${FB_CONFIG.pageUrl}" target="_blank" rel="noopener noreferrer"
                   class="inline-flex items-center gap-2 bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold px-6 py-3 rounded-full text-sm transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5">
                    <i class="fa-brands fa-facebook"></i> Ir a Facebook EPIAM Oficial
                </a>
            </div>
        `;
        return;
    }

    // Caso 2: Renderizar las publicaciones vigentes
    contenedor.innerHTML = postsVigentes.map(post => {
        const textoCompleto = (post.message || 'Publicación oficial en Facebook').trim();
        const textoCorto = textoCompleto.length > 175 ? textoCompleto.substring(0, 175) + '...' : textoCompleto;
        const fechaTexto = formatearFechaPost(post.created_time);
        const urlPost = post.permalink_url || FB_CONFIG.pageUrl;
        
        // Imagen del post o placeholder institucional
        const imagenHtml = post.full_picture 
            ? `<div class="relative h-52 w-full overflow-hidden bg-slate-100">
                 <img src="${post.full_picture}" alt="Imagen de aviso Facebook" 
                      class="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy" 
                      onerror="this.onerror=null; this.parentElement.style.display='none';">
                 <span class="absolute top-3 right-3 bg-blue-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md flex items-center gap-1.5">
                     <i class="fa-brands fa-facebook-f"></i> Facebook
                 </span>
               </div>`
            : `<div class="relative p-4 bg-gradient-to-r from-emerald-800 to-green-700 text-white flex justify-between items-center">
                 <span class="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                     <i class="fa-solid fa-bullhorn text-amber-300"></i> Comunicado Oficial
                 </span>
                 <span class="bg-blue-600/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                     <i class="fa-brands fa-facebook-f"></i> Facebook
                 </span>
               </div>`;

        return `
            <article class="news-card bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between" data-category="noticia">
                <div>
                    ${imagenHtml}
                    <div class="p-6">
                        <div class="text-xs text-slate-400 mb-2.5 flex items-center gap-2 font-medium">
                            <span class="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md font-semibold border border-emerald-200/60">
                                <i class="fa-solid fa-circle text-[6px] animate-pulse"></i> Vigente
                            </span>
                            <span>&bull;</span>
                            <span class="flex items-center gap-1">
                                <i class="fa-regular fa-clock"></i> ${fechaTexto}
                            </span>
                        </div>
                        <p class="text-slate-800 text-sm sm:text-base leading-relaxed whitespace-pre-line font-normal mb-4">
                            ${textoCorto}
                        </p>
                    </div>
                </div>
                <div class="p-6 pt-0 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <a href="${urlPost}" target="_blank" rel="noopener noreferrer"
                       class="text-blue-600 hover:text-blue-700 font-bold text-xs inline-flex items-center gap-1.5 group transition-colors">
                        Ver publicación completa <i class="fa-solid fa-arrow-up-right-from-square text-[10px] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
                    </a>
                    <span class="text-[11px] text-slate-400 font-medium">UNAJMA</span>
                </div>
            </article>
        `;
    }).join('');
}

// Inicializar al cargar el DOM
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderizarNoticiasFacebook);
} else {
    renderizarNoticiasFacebook();
}
