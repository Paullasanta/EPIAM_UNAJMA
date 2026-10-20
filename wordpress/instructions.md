# Guía Oficial de Despliegue en WordPress (UNAJMA)
**Escuela Profesional de Ingeniería Ambiental (EPIAM) • Facultad de Ingeniería**

Esta carpeta contiene la arquitectura modular desarrollada para integrarse con el WordPress institucional de la **Universidad Nacional José María Arguedas** (`unajma.edu.pe`).

---

## 📁 1. Estructura Completa del Proyecto

```text
PAGINA_WEB_AMBIENTAL/
│
├── index.html                    ← Página principal completa
├── index_backup_original.html    ← Copia de respaldo
│
├── data/                         ← ⭐ DATOS DINÁMICOS (edita aquí)
│   ├── profesores.json           ← Agrega/edita docentes aquí
│   └── avisos.json               ← Agrega/edita avisos aquí
│
├── fotos/                        ← ⭐ FOTOS GESTIONABLES
│   ├── profesores/               ← Fotos de docentes
│   │   ├── NOMENCLATURA.md       ← Instrucciones de nombrado
│   │   └── PROF_ApellidoNombre_Grado.jpg
│   ├── avisos/                   ← PDFs y flyers de avisos
│   │   └── AVISO_NombreDocumento_YYYY.pdf
│   └── galeria/                  ← Galería institucional
│       └── GAL_YYYY-MM-DD_descripcion.jpg
│
├── assets/
│   ├── imagenes/
│   │   ├── FOTOS/                ← 34 fotos institucionales disponibles
│   │   │   └── IMAGEN 1.jpg ... IMAGEN 34.jpg
│   │   ├── Logo_EPIAM.jpg
│   │   └── PORTADA PRESENTACIÓN 2.jpg
│   ├── css/
│   │   └── unajma-theme.css
│   └── js/
│       ├── main.js
│       └── malla-data.js
│
├── chatbot/                      ← Chatbot Arguedin
│   ├── chatbot.css
│   ├── chatbot.js
│   └── knowledge-base.json
│
└── wordpress/                    ← Plantillas PHP para WordPress
    ├── instructions.md           ← Este archivo
    ├── page-epiam.php
    └── template-parts/
        └── (archivos .php por sección)
```

---

## 📸 2. Cómo Agregar Fotos de Docentes

### Nomenclatura Obligatoria
```
PROF_ApellidoNombre_Grado.jpg
```
**Ejemplos:**
- `PROF_ArosteguiEdward_DR.jpg`    → Dr. Edward Aróstegui León
- `PROF_AbollanedaBryan_MSc.jpg`   → Mtro. Bryan Abollaneda
- `PROF_FloresMargarita_ING.jpg`   → Ing. Margarita Flores

### Pasos
1. Sube la foto a la carpeta `fotos/profesores/` con el nombre correcto
2. Abre `data/profesores.json` y agrega un nuevo objeto:
```json
{
  "id": 4,
  "nombre": "Dr. Carlos Quispe Mamani",
  "cargo": "Docente Principal",
  "especialidad": "Recursos Hídricos Altoandinos",
  "grado": "Doctor",
  "renacyt": "P0098765",
  "foto": "fotos/profesores/PROF_QuispeCarlos_DR.jpg",
  "foto_fallback": "",
  "orcid": "0000-0000-0000-0000",
  "activo": true
}
```
3. La página mostrará la nueva tarjeta automáticamente ✅

---

## 📢 3. Cómo Agregar Avisos y Comunicados

### Tipos válidos
| Tipo | Uso |
|------|-----|
| `alerta` | Avisos urgentes, alertas académicas |
| `convocatoria` | Matrículas, concursos, postulaciones |
| `evento` | Seminarios, talleres, conferencias |
| `circular` | Circulares internas y oficios |
| `noticia` | Noticias y logros institucionales |

### Pasos
1. Abre `data/avisos.json` y agrega un nuevo objeto:
```json
{
  "id": 6,
  "tipo": "evento",
  "titulo": "Taller de Monitoreo de Calidad del Agua",
  "descripcion": "Taller práctico en el Laboratorio de Aguas EPIAM.",
  "fecha": "2026-10-20",
  "fecha_limite": "2026-10-18",
  "lugar": "Lab. Calidad de Aguas — Campus Ayabacas",
  "enlace": "",
  "enlace_texto": "",
  "documento": "fotos/avisos/AVISO_TallerAgua_2026.pdf",
  "activo": true
}
```
2. Para adjuntar PDF: súbelo a `fotos/avisos/` con nombre `AVISO_Descripcion_YYYY.pdf`
3. Los avisos se muestran con filtros por tipo automáticamente ✅

---

## 🚀 4. Despliegue en WordPress

### Paso 1: Subir archivos (cPanel / FTP)
1. Sube **toda la carpeta** `PAGINA_WEB_AMBIENTAL/` al servidor
2. Ruta sugerida: `wp-content/themes/[tema-activo]/epiam/`

### Paso 2: Subir templates PHP
1. Copia `page-epiam.php` a la raíz del tema: `wp-content/themes/[tema]/`
2. Copia `wordpress/template-parts/` a `wp-content/themes/[tema]/template-parts/epiam/`

### Paso 3: Crear la página en WordPress
1. Ve a **Páginas > Añadir nueva**
2. Título: `Ingeniería Ambiental` o `EPIAM`
3. En **Atributos de página > Plantilla**, selecciona: **Portal EPIAM**
4. Publicar ✅

### Paso 4: Gestión continua (sin tocar código)
- **Nuevo docente** → solo edita `data/profesores.json`
- **Nuevo aviso** → solo edita `data/avisos.json`
- **Nueva foto** → sube a `fotos/profesores/` con la nomenclatura correcta

---

## 🤖 5. Chatbot Arguedin

- Funciona de inmediato sin configuración adicional
- Para actualizar respuestas: edita `chatbot/knowledge-base.json`
- Para conectar con IA (Gemini/OpenAI): modifica el hook en `chatbot/chatbot.js`


---

## 📁 1. Estructura de Archivos para WordPress

```text
wp-content/themes/astra-child/   (o el tema activo de la UNAJMA)
│
├── page-epiam.php               <- Plantilla personalizada de página
├── template-parts/
│   └── epiam/                   <- Copiar aquí todos los archivos de wordpress/template-parts/
│       ├── topbar.php
│       ├── header-nav.php
│       ├── hero.php
│       ├── nosotros.php
│       ├── estatuto.php
│       ├── malla.php
│       ├── laboratorios.php
│       ├── investigacion.php
│       ├── docentes.php
│       ├── noticias.php
│       ├── servicios.php
│       ├── contacto.php
│       └── footer.php
│
└── epiam-assets/                <- Copiar las carpetas assets/ y chatbot/
    ├── css/
    │   └── unajma-theme.css
    ├── js/
    │   ├── main.js
    │   └── malla-data.js
    └── chatbot/
        ├── chatbot.css
        ├── chatbot.js
        └── knowledge-base.json
```

---

## 🚀 2. Pasos para Subir y Activar en WordPress

### Paso 1: Subir archivos mediante cPanel / FTP o Administrador de Archivos
1. Ingresa al cPanel o servidor web de la UNAJMA.
2. Ve a la ruta del tema hijo activo: `wp-content/themes/astra-child/` (o el tema que use la universidad).
3. Sube el archivo `page-epiam.php` en la raíz de dicha carpeta.
4. Crea la carpeta `template-parts/epiam/` y sube los archivos de `wordpress/template-parts/`.
5. Crea la carpeta `epiam-assets/` y sube las carpetas `css/`, `js/` y `chatbot/`.

### Paso 2: Crear la Página en el Panel de Administración de WordPress
1. Ingresa a `unajma.edu.pe/wp-admin/`.
2. Ve a **Páginas > Añadir nueva**.
3. Ponle de título: `Ingeniería Ambiental` (o `EPIAM`).
4. En la barra lateral derecha, busca la sección **Atributos de página** > **Plantilla** (Template).
5. Selecciona la plantilla: **`Portal EPIAM - Ingeniería Ambiental UNAJMA`**.
6. Haz clic en **Publicar**.

---

## 🤖 3. Configuración del Chatbot en WordPress

El chatbot **Arguedin** ya viene configurado como módulo independiente:
* Funciona de inmediato al cargar la página sin configuraciones adicionales.
* Las respuestas sobre la malla, el estatuto, los requisitos de titulación y laboratorios están en `epiam-assets/chatbot/knowledge-base.json`.
* Para actualizar preguntas o respuestas en el futuro, solo editas ese archivo JSON desde el Administrador de Archivos de WordPress.
* Si en el futuro deseas conectarlo con una IA (OpenAI o Gemini), el archivo `chatbot.js` cuenta con el hook preparado para cambiar a modo API.
