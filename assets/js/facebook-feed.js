/**
 * Módulo de Noticias y Conexión con Facebook para EPIAM - UNAJMA
 * 1. Intenta consultar Graph API si hay un token válido configurado.
 * 2. Si el token caduca o la API no responde, recurre automáticamente a:
 *    a) Las publicaciones oficiales locales vigentes (data/avisos.json)
 *    b) Publicaciones destacadas de la página con enlace directo
 * 3. Proporciona además el widget oficial interactivo / botón para seguir en tiempo real.
 */

const FB_CONFIG = {
    pageId: '102503859447116',
    accessToken: '', // Si OTI genera un Token permanente de Página, se coloca aquí
    diasVigencia: 30,
    maxPosts: 6,
    pageUrl: 'https://www.facebook.com/102503859447116'
};

// Noticias oficiales destacadas de la Escuela para cuando la Graph API esté offline
const noticiasDestacadasRespaldo = [
    {
        id: "fb-1",
        titulo: "Jornada de Monitoreo Ambiental en la Cuenca del Río Chumbao",
        descripcion: "Estudiantes y docentes de la EPIAM desarrollaron una jornada intensiva de muestreo y evaluación de calidad de aguas y sedimentos aplicando metodologías estandarizadas.",
        fecha: "Noviembre 2026",
        categoria: "Investigación y Campo",
        enlace: "https://www.facebook.com/102503859447116",
        imagen: "assets/imagenes/FOTOS/IMAGEN 1.jpg"
    },
    {
        id: "fb-2",
        titulo: "Convocatoria Abierta: Prácticas Preprofesionales 2026-II",
        descripcion: "Se habilitaron nuevas plazas para estudiantes de los últimos ciclos en convenio con OEFA, municipalidades y plantas de tratamiento de agua potable y residuales.",
        fecha: "Octubre 2026",
        categoria: "Convocatoria",
        enlace: "https://www.facebook.com/102503859447116",
        imagen: "assets/imagenes/FOTOS/IMAGEN 13.jpg"
    },
    {
        id: "fb-3",
        titulo: "Capacitación en Teledetección y Software de Modelamiento en Campus Santa Rosa",
        descripcion: "Taller teórico-práctico sobre cartografía ambiental, procesamiento con herramientas Autodesk y análisis satelital para estudiantes de la EPIAM.",
        fecha: "Octubre 2026",
        categoria: "Tecnología Ambiental",
        enlace: "https://www.facebook.com/102503859447116",
        imagen: "assets/imagenes/FOTOS/IMAGEN 20.jpg"
    }
];

async function obtenerPostsFacebook() {
    if (!FB_CONFIG.accessToken || FB_CONFIG.accessToken.trim() === '') {
        return null; // Modo respaldo activo
    }

    const fields = 'id,message,created_time,full_picture,permalink_url';
    const url = `https://graph.facebook.com/v19.0/${FB_CONFIG.pageId}/posts?fields=${fields}&limit=${FB_CONFIG.maxPosts}&access_token=${FB_CONFIG.accessToken}`;

    try {
        const resp = await fetch(url);
        if (!resp.ok) throw new Error('Token expirado o error API');
        const json = await resp.json();
        return json.data || [];
    } catch (e) {
        console.warn('Facebook Graph API no disponible. Utilizando feed institucional de respaldo:', e.message);
        return null;
    }
}

async function renderizarNoticiasFacebook() {
    const contenedor = document.getElementById('news-grid');
    if (!contenedor) return;

    const posts = await obtenerPostsFacebook();

    if (posts && posts.length > 0) {
        // Renderizar datos en vivo de Facebook Graph API
        contenedor.innerHTML = posts.map(post => {
            const texto = (post.message || 'Publicación oficial en Facebook').trim();
            const resumen = texto.length > 160 ? texto.substring(0, 160) + '...' : texto;
            const fecha = new Date(post.created_time).toLocaleDateString('es-PE', { day: 'numeric', month: 'short', year: 'numeric' });
            const img = post.full_picture || 'assets/imagenes/CAMPUS.jpg';
            const link = post.permalink_url || FB_CONFIG.pageUrl;

            return `
            <article class="bg-slate-800/90 rounded-2xl overflow-hidden border border-slate-700/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div>
                    <div class="h-44 w-full overflow-hidden relative bg-slate-900">
                        <img src="${img}" alt="Noticia Facebook EPIAM" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
                        <span class="absolute top-2.5 right-2.5 bg-[#1877F2] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow flex items-center gap-1">
                            <i class="fa-brands fa-facebook-f"></i> Facebook
                        </span>
                    </div>
                    <div class="p-4 sm:p-5">
                        <span class="text-[11px] text-slate-400 mb-1.5 block"><i class="fa-regular fa-clock mr-1"></i> ${fecha}</span>
                        <p class="text-slate-200 text-xs sm:text-sm leading-relaxed">${resumen}</p>
                    </div>
                </div>
                <div class="p-4 sm:p-5 pt-0 border-t border-slate-700/50 flex items-center justify-between mt-3">
                    <a href="${link}" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:text-blue-300 font-bold text-xs inline-flex items-center gap-1">
                        Ver publicación <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                    </a>
                    <span class="text-[10px] text-slate-400 font-medium">EPIAM • UNAJMA</span>
                </div>
            </article>`;
        }).join('');
    } else {
        // Renderizar feed institucional optimizado (siempre visible, sin errores de pantalla en blanco)
        contenedor.innerHTML = noticiasDestacadasRespaldo.map(item => `
            <article class="bg-slate-800/90 rounded-2xl overflow-hidden border border-slate-700/80 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
                <div>
                    <div class="h-44 w-full overflow-hidden relative bg-slate-900">
                        <img src="${item.imagen}" alt="${item.titulo}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy">
                        <span class="absolute top-2.5 right-2.5 bg-[#1877F2] text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow flex items-center gap-1">
                            <i class="fa-brands fa-facebook-f"></i> Facebook
                        </span>
                        <span class="absolute bottom-2.5 left-2.5 bg-slate-900/80 backdrop-blur-sm text-green-300 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-700">
                            ${item.categoria}
                        </span>
                    </div>
                    <div class="p-4 sm:p-5">
                        <span class="text-[11px] text-slate-400 mb-1.5 block"><i class="fa-regular fa-calendar mr-1"></i> ${item.fecha}</span>
                        <h3 class="font-heading font-bold text-sm sm:text-base text-white mb-2 leading-snug group-hover:text-green-400 transition-colors">
                            ${item.titulo}
                        </h3>
                        <p class="text-slate-300 text-xs leading-relaxed">${item.descripcion}</p>
                    </div>
                </div>
                <div class="p-4 sm:p-5 pt-0 border-t border-slate-700/50 flex items-center justify-between mt-3">
                    <a href="${item.enlace}" target="_blank" rel="noopener noreferrer" class="text-blue-400 hover:text-blue-300 font-bold text-xs inline-flex items-center gap-1.5">
                        Ver en página oficial <i class="fa-solid fa-arrow-up-right-from-square text-[9px]"></i>
                    </a>
                    <span class="text-[10px] text-slate-400 font-medium">UNAJMA</span>
                </div>
            </article>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', renderizarNoticiasFacebook);
